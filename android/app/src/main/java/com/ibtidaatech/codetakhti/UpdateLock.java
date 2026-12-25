package com.ibtidaatech.codetakhti;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;

import com.google.android.play.core.appupdate.AppUpdateInfo;
import com.google.android.play.core.appupdate.AppUpdateManager;
import com.google.android.play.core.appupdate.AppUpdateManagerFactory;
import com.google.android.play.core.appupdate.AppUpdateOptions;
import com.google.android.play.core.install.model.AppUpdateType;
import com.google.android.play.core.install.model.UpdateAvailability;

/**
 * Asks Google Play whether a newer version exists, and starts the update.
 *
 * Answers are "available", "running" (an update was started and not finished),
 * "current", or "unknown" when Play cannot say: no internet, or the app was not
 * installed from Play. Only a clear answer from Play ever locks the app.
 */
final class UpdateLock {
    static final int REQUEST_UPDATE = 7105;

    interface Answer {
        void state(String state);
    }

    private final Activity activity;
    private final AppUpdateManager manager;

    UpdateLock(Activity activity) {
        this.activity = activity;
        this.manager = AppUpdateManagerFactory.create(activity.getApplicationContext());
    }

    void check(Answer answer) {
        manager.getAppUpdateInfo()
                .addOnSuccessListener(info -> answer.state(stateOf(info)))
                .addOnFailureListener(error -> answer.state("unknown"));
    }

    /** Opens Play's own update screen, or the Play Store page if that is not possible. */
    void start() {
        manager.getAppUpdateInfo()
                .addOnSuccessListener(info -> {
                    if ("current".equals(stateOf(info)) || !startPlayScreen(info)) {
                        openStorePage();
                    }
                })
                .addOnFailureListener(error -> openStorePage());
    }

    private boolean startPlayScreen(AppUpdateInfo info) {
        if (!info.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE)
                && info.updateAvailability() != UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS) {
            return false;
        }
        try {
            return manager.startUpdateFlowForResult(info, activity,
                    AppUpdateOptions.newBuilder(AppUpdateType.IMMEDIATE).build(), REQUEST_UPDATE);
        } catch (Exception e) {
            return false;
        }
    }

    private void openStorePage() {
        String id = activity.getPackageName();
        try {
            activity.startActivity(new Intent(Intent.ACTION_VIEW,
                    Uri.parse("market://details?id=" + id)).setPackage("com.android.vending"));
        } catch (ActivityNotFoundException e) {
            try {
                activity.startActivity(new Intent(Intent.ACTION_VIEW,
                        Uri.parse("https://play.google.com/store/apps/details?id=" + id)));
            } catch (ActivityNotFoundException ignored) {
                // No Play Store and no browser on this phone.
            }
        }
    }

    private static String stateOf(AppUpdateInfo info) {
        switch (info.updateAvailability()) {
            case UpdateAvailability.UPDATE_AVAILABLE:
                return "available";
            case UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS:
                return "running";
            case UpdateAvailability.UPDATE_NOT_AVAILABLE:
                return "current";
            default:
                return "unknown";
        }
    }
}
