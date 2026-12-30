package com.ibtidaatech.codetakhti;

import android.app.Service;
import android.content.Intent;
import android.os.Binder;
import android.os.IBinder;

/**
 * Does nothing itself. While Chrome shows a page of CodeTakhti it holds on to this
 * service, and Android then treats CodeTakhti as being in use, so it can answer.
 */
public class KeepAliveService extends Service {
    private final IBinder binder = new Binder();

    @Override
    public IBinder onBind(Intent intent) {
        return binder;
    }
}
