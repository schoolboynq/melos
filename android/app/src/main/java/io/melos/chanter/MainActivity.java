package io.melos.chanter;

import android.Manifest;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.PermissionRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.core.content.ContextCompat;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebChromeClient;

public class MainActivity extends BridgeActivity {

    private PermissionRequest pendingAudioRequest;
    private ActivityResultLauncher<String> micPermissionLauncher;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        micPermissionLauncher = registerForActivityResult(
            new ActivityResultContracts.RequestPermission(),
            granted -> {
                if (pendingAudioRequest != null) {
                    if (granted) {
                        pendingAudioRequest.grant(new String[]{ PermissionRequest.RESOURCE_AUDIO_CAPTURE });
                    } else {
                        pendingAudioRequest.deny();
                    }
                    pendingAudioRequest = null;
                }
            }
        );

        super.onCreate(savedInstanceState);

        // Keep screen awake while practicing on the analogion/kliros.
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        // Edge-to-edge inset padding on the parent container so fixed HTML toolbars
        // never overlap status/nav bars or display cutouts.
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        View content = findViewById(android.R.id.content);
        if (content != null) {
            content.setBackgroundColor(Color.parseColor("#6a1b22"));
            int chrome = WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout();
            ViewCompat.setOnApplyWindowInsetsListener(content, (v, insets) -> {
                Insets safe = insets.getInsets(chrome);
                v.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                return new WindowInsetsCompat.Builder(insets)
                    .setInsets(chrome, Insets.NONE)
                    .setInsetsIgnoringVisibility(chrome, Insets.NONE)
                    .setDisplayCutout(null)
                    .build();
            });
            ViewCompat.requestApplyInsets(content);
        }

        // Strict offline WebView settings + safe localhost-only microphone grant.
        WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (webView != null) {
            WebSettings settings = webView.getSettings();
            settings.setMediaPlaybackRequiresUserGesture(false);
            settings.setBlockNetworkLoads(true);
            settings.setAllowFileAccess(false);
            settings.setAllowContentAccess(false);

            webView.setWebChromeClient(new BridgeWebChromeClient(getBridge()) {
                @Override
                public void onPermissionRequest(final PermissionRequest request) {
                    Uri origin = request.getOrigin();
                    boolean isLocalOrigin = origin != null
                        && "https".equals(origin.getScheme())
                        && "localhost".equals(origin.getHost());

                    boolean asksAudio = false;
                    for (String res : request.getResources()) {
                        if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(res)) {
                            asksAudio = true;
                            break;
                        }
                    }

                    if (!isLocalOrigin || !asksAudio) {
                        request.deny();
                        return;
                    }

                    if (ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.RECORD_AUDIO)
                        == PackageManager.PERMISSION_GRANTED) {
                        runOnUiThread(() -> request.grant(new String[]{ PermissionRequest.RESOURCE_AUDIO_CAPTURE }));
                    } else {
                        pendingAudioRequest = request;
                        micPermissionLauncher.launch(Manifest.permission.RECORD_AUDIO);
                    }
                }
            });
        }

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView wv = getBridge() != null ? getBridge().getWebView() : null;
                if (wv == null) {
                    finish();
                    return;
                }
                wv.evaluateJavascript(
                    "(function(){ return (window.__melosHandleBack && window.__melosHandleBack()) ? 'handled' : 'exit'; })();",
                    result -> {
                        if (!"\"handled\"".equals(result)) {
                            setEnabled(false);
                            getOnBackPressedDispatcher().onBackPressed();
                        }
                    }
                );
            }
        });
    }
}
