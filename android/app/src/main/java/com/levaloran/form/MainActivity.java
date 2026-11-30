package com.levaloran.form;
import android.app.Activity;
import android.os.Bundle;
import android.content.Intent;
import android.net.Uri;
import android.webkit.*;
import android.widget.Toast;
public class MainActivity extends Activity {
    private static final String SITE = "https://levaloran.github.io/FORM/";
    private static final int PICK = 42;
    private static final String CALLBACK_SCHEME = "com.levaloran.form";
    private static String callbackUrl(Intent intent) {
        if (intent == null || !Intent.ACTION_VIEW.equals(intent.getAction())) return null;
        Uri u = intent.getData();
        if (u == null || !CALLBACK_SCHEME.equals(u.getScheme()) || !"auth".equals(u.getEncodedAuthority()) || !"/callback".equals(u.getPath()) || u.getFragment()!=null) return null;
        try {
            if (u.getQueryParameterNames().size()!=1 || u.getQueryParameters("code").size()!=1) return null;
            String code=u.getQueryParameter("code");
            if (code==null || !code.matches("[A-Za-z0-9._~-]{16,512}")) return null;
            // Do not load arbitrary URLs or accept session tokens from external intents.
            return SITE + "?code=" + Uri.encode(code);
        } catch (RuntimeException e) { return null; }
    }
    private boolean handleCallback(Intent intent) {
        if (intent==null || !Intent.ACTION_VIEW.equals(intent.getAction())) return false;
        String target=callbackUrl(intent);
        // Consume once; never retain the inbound authorization code in this Activity's intent.
        setIntent(new Intent(this, MainActivity.class));
        if (target==null) return false;
        web.loadUrl(target);
        return true;
    }
    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        if (!handleCallback(intent) && Intent.ACTION_VIEW.equals(intent.getAction()))
            Toast.makeText(this,"Некорректная ссылка входа FORM",Toast.LENGTH_SHORT).show();
    }
    private WebView web;
    private ValueCallback<Uri[]> picker;
    private boolean local(Uri u) { return "https".equals(u.getScheme()) && "levaloran.github.io".equalsIgnoreCase(u.getHost()) && u.getPath()!=null && u.getPath().startsWith("/FORM/"); }
    private void external(Uri u) { if (!"https".equals(u.getScheme())) return; try { startActivity(new Intent(Intent.ACTION_VIEW,u)); } catch (Exception e) { Toast.makeText(this,"Нет браузера",Toast.LENGTH_SHORT).show(); } }
    @Override public void onCreate(Bundle state) {
        super.onCreate(state); web = new WebView(this); setContentView(web);
        WebSettings s=web.getSettings(); s.setUserAgentString(s.getUserAgentString()+" FORMAndroid/1.2.3"); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setAllowFileAccess(false); s.setAllowContentAccess(true); s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW); s.setJavaScriptCanOpenWindowsAutomatically(false); s.setSupportMultipleWindows(false);
        CookieManager.getInstance().setAcceptCookie(true); CookieManager.getInstance().setAcceptThirdPartyCookies(web,false);
        web.setWebViewClient(new WebViewClient(){ @Override public boolean shouldOverrideUrlLoading(WebView w,WebResourceRequest r){ if(!r.isForMainFrame()) return false; Uri u=r.getUrl(); if(local(u))return false; external(u); return true; } });
        web.setWebChromeClient(new WebChromeClient(){ @Override public boolean onShowFileChooser(WebView w,ValueCallback<Uri[]> cb,FileChooserParams p){if(picker!=null)picker.onReceiveValue(null); picker=cb; try{startActivityForResult(p.createIntent(),PICK);return true;}catch(Exception e){picker=null;cb.onReceiveValue(null);return true;}} });
        web.setDownloadListener((url,ua,cd,mime,len)->{if(url.startsWith("https://"))external(Uri.parse(url));else Toast.makeText(this,"Для экспорта откройте FORM в браузере",Toast.LENGTH_LONG).show();});
        if(!handleCallback(getIntent()) && (state==null||web.restoreState(state)==null))web.loadUrl(SITE);
    }
    @Override protected void onActivityResult(int request,int result,Intent data){super.onActivityResult(request,result,data);if(request==PICK&&picker!=null){picker.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result,data));picker=null;}}
    @Override protected void onSaveInstanceState(Bundle out){web.saveState(out);super.onSaveInstanceState(out);}
    @Override public void onBackPressed(){if(web.canGoBack())web.goBack();else super.onBackPressed();}
    @Override protected void onDestroy(){if(picker!=null)picker.onReceiveValue(null);if(web!=null){web.stopLoading();web.destroy();}super.onDestroy();}
}
