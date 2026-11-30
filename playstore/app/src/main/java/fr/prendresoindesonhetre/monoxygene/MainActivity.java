package fr.prendresoindesonhetre.monoxygene;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.graphics.Rect;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.DisplayCutout;
import android.view.View;
import android.view.ViewTreeObserver;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.window.OnBackInvokedDispatcher;

import java.util.Locale;

/**
 * Mon Oxygène pour le Play Store : affiche en plein écran la version web v83 validée,
 * rangée dans l'appli (assets/web, copiée depuis pwa/www à la construction).
 * L'écran reste allumé pendant une séance, un lien vers l'extérieur s'ouvre dans le navigateur,
 * et les achats Mon Oxygène Plus passent par Google Play (voir Achats).
 */
public class MainActivity extends Activity {
    private static final String DOSSIER_WEB = "file:///android_asset/web/";

    private WebView webView;
    private Achats achats;
    private boolean dejaAffichee;
    /** Place exacte de la caméra dans l'écran (trou ou encoche), en pixels de la page : [{g,h,d,b}, …]. */
    private volatile String decoupes = "[]";
    /** Hauteur du clavier qui recouvre le bas de la page, en pixels de la page (0 = clavier fermé). */
    private volatile float clavier = 0f;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Téléphones : toujours couchés, dans un sens ou dans l’autre selon la façon dont on les tient (AndroidManifest, sensorLandscape : Yoann, 30 nov. 2026, téléphone en charge). Tablettes : dans le sens où on les tient, on peut les tourner
        // librement ; debout, la page prend sa version debout (choix de Yoann, 26 nov. 2026).
        if (getResources().getConfiguration().smallestScreenWidthDp >= 600) {
            setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_FULL_USER);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = Build.VERSION.SDK_INT >= Build.VERSION_CODES.R
                    ? WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS
                    : WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }

        webView = new WebView(this);
        webView.setBackgroundColor(Color.TRANSPARENT);
        webView.addJavascriptInterface(new Ecran(), "MonOxygeneEcran");
        achats = new Achats(this, webView);
        webView.addJavascriptInterface(achats, "MonOxygeneAchats");
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                if (url.startsWith(DOSSIER_WEB)) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
                } catch (Exception e) {
                    // Aucune appli pour ouvrir ce lien : on reste dans Mon Oxygène.
                }
                return true;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                // La WebView d'Android ne connaît pas navigator.wakeLock, que la séance demande
                // pour garder l'écran allumé : l'appli le fournit elle-même.
                view.evaluateJavascript(
                        "if(!('wakeLock' in navigator)&&window.MonOxygeneEcran){Object.defineProperty(navigator,'wakeLock',{value:{request:function(){"
                                + "MonOxygeneEcran.garderAllume(true);return Promise.resolve({released:false,type:'screen',"
                                + "release:function(){this.released=true;MonOxygeneEcran.garderAllume(false);return Promise.resolve();},"
                                + "addEventListener:function(){},removeEventListener:function(){}});}}});}",
                        null);
            }
        });

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        // Les fichiers de l'appli (file:///android_asset) restent lisibles ; le reste du téléphone, non.
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setSupportZoom(false);
        settings.setTextZoom(100);

        // La page demande où est la caméra pour que « Mon Oxygène », le lotus et Pause/Stop ne passent jamais dessous,
        // quel que soit le téléphone et le sens dans lequel on le tient.
        webView.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
                majDecoupes(insets);
                // Android 11 et plus : la hauteur du clavier arrive avec les autres marges de l'écran
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                    majClavier(insets.getInsets(WindowInsets.Type.ime()).bottom);
                }
                return v.onApplyWindowInsets(insets);
            }
        });
        // Android 10 et avant (plein écran) : on mesure la partie de l'écran que le clavier laisse visible
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) {
            webView.getViewTreeObserver().addOnGlobalLayoutListener(new ViewTreeObserver.OnGlobalLayoutListener() {
                @Override
                public void onGlobalLayout() {
                    if (webView == null) return;
                    Rect visible = new Rect();
                    webView.getWindowVisibleDisplayFrame(visible);
                    int[] pos = new int[2];
                    webView.getLocationOnScreen(pos);
                    int cache = pos[1] + webView.getHeight() - visible.bottom;
                    // moins de 15 % de la hauteur : une barre du système, pas un clavier
                    majClavier(cache > webView.getHeight() * 0.15f ? cache : 0);
                }
            });
        }

        setContentView(webView);
        enterImmersiveMode();
        webView.loadUrl(DOSSIER_WEB + "index.html");

        // Bouton ou geste « retour » : il ne fait jamais quitter l'appli (choix de Yoann, 28 nov. 2026) ;
        // c'est la page qui décide (fermer la fenêtre ouverte, page d'avant, pause de la séance…).
        // Android 13 et plus : par le « retour prédictif » ; avant : par onBackPressed ci-dessous.
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::retourDansLaPage);
        }
    }

    /** Transmet « retour » à la page (window.MonOxygeneRetour) ; l'appli reste ouverte. */
    private void retourDansLaPage() {
        if (webView != null) {
            webView.evaluateJavascript("window.MonOxygeneRetour&&window.MonOxygeneRetour()", null);
        }
    }

    /** Android 12 et avant (et 13 à 15 sans retour prédictif) : sans appel à super, l'appli ne se ferme pas. */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        retourDansLaPage();
    }

    /** Appelé par la page (navigator.wakeLock) au début et à la fin d'une séance. */
    private class Ecran {
        @JavascriptInterface
        public void garderAllume(final boolean allume) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    if (allume) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                    else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                }
            });
        }

        /** Place de la caméra dans l'écran (voir majDecoupes), lue par la page à chaque mise en place. */
        @JavascriptInterface
        public String decoupes() {
            return decoupes;
        }

        /**
         * « Signaler un problème » (Yoann, 30 nov. 2026 : couché, le clavier prend presque tout l'écran) :
         * sur un téléphone, l'écran passe debout le temps d'écrire (le clavier ne prend plus que le bas),
         * puis redevient couché quand la fenêtre se ferme. Les tablettes restent libres, rien ne change.
         */
        @JavascriptInterface
        public void ecrireDebout(final boolean debout) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    if (getResources().getConfiguration().smallestScreenWidthDp >= 600) return;
                    setRequestedOrientation(debout
                            ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT
                            : ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
                }
            });
        }

        /** Hauteur du clavier en pixels de la page (0 = fermé) : la fenêtre où l'on écrit se range au-dessus. */
        @JavascriptInterface
        public float clavier() {
            return clavier;
        }

        /** Installée depuis le Play Store (true), ou depuis un fichier APK d'essai (false). */
        @JavascriptInterface
        public boolean depuisPlayStore() {
            String source = null;
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                    source = getPackageManager().getInstallSourceInfo(getPackageName()).getInstallingPackageName();
                } else {
                    source = getPackageManager().getInstallerPackageName(getPackageName());
                }
            } catch (Exception e) {
                // Inconnu : on la considère comme une version d'essai.
            }
            return "com.android.vending".equals(source);
        }
    }

    private void majDecoupes(WindowInsets insets) {
        String json = "[]";
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            DisplayCutout camera = insets.getDisplayCutout();
            if (camera != null) {
                float d = getResources().getDisplayMetrics().density;
                int[] pos = new int[2];
                webView.getLocationInWindow(pos);
                StringBuilder sb = new StringBuilder("[");
                for (Rect r : camera.getBoundingRects()) {
                    if (r.isEmpty()) continue;
                    if (sb.length() > 1) sb.append(',');
                    sb.append(String.format(Locale.ROOT, "{\"g\":%.1f,\"h\":%.1f,\"d\":%.1f,\"b\":%.1f}",
                            (r.left - pos[0]) / d, (r.top - pos[1]) / d, (r.right - pos[0]) / d, (r.bottom - pos[1]) / d));
                }
                json = sb.append(']').toString();
            }
        }
        if (!json.equals(decoupes)) {
            decoupes = json;
            if (webView != null) webView.post(new Runnable() {
                @Override
                public void run() {
                    if (webView != null) webView.evaluateJavascript("window.dispatchEvent(new Event('monoxygene-decoupes'))", null);
                }
            });
        }
    }

    /** Le clavier s'ouvre, se ferme ou change de taille : la page le sait (évènement monoxygene-clavier). */
    private void majClavier(int pixels) {
        float d = getResources().getDisplayMetrics().density;
        float valeur = Math.max(0, pixels) / d;
        if (Math.abs(valeur - clavier) < 1f) return;
        clavier = valeur;
        if (webView != null) webView.post(new Runnable() {
            @Override
            public void run() {
                if (webView != null) webView.evaluateJavascript("window.dispatchEvent(new Event('monoxygene-clavier'))", null);
            }
        });
    }

    private void enterImmersiveMode() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            // À partir d'Android 15, l'appli occupe déjà tout l'écran d'office.
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.VANILLA_ICE_CREAM) {
                getWindow().setDecorFitsSystemWindows(false);
            }
            WindowInsetsController controller = getWindow().getInsetsController();
            if (controller != null) {
                controller.hide(WindowInsets.Type.systemBars());
                controller.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN,
                    WindowManager.LayoutParams.FLAG_FULLSCREEN);
            getWindow().getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) enterImmersiveMode();
    }

    @Override
    protected void onResume() {
        super.onResume();
        enterImmersiveMode();
        if (webView != null) webView.onResume();
        // De retour dans l'appli (après Google Play par exemple) : on relit les achats.
        if (dejaAffichee && achats != null) achats.actualiser();
        dejaAffichee = true;
    }

    @Override
    protected void onPause() {
        // Appli réduite, appel, écran éteint : la séance en cours se met en pause (choix de Yoann, 28 nov. 2026).
        if (webView != null) {
            webView.evaluateJavascript("window.MonOxygenePause&&window.MonOxygenePause()", null);
            webView.onPause();
        }
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (achats != null) achats.fermer();
        if (webView != null) {
            webView.loadUrl("about:blank");
            webView.stopLoading();
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
