import React, { useState } from 'react';
import { Download, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        className="tb-btn"
        onClick={() => {
          void install();
        }}
        title="Installa CV Studio ATS come applicazione desktop o mobile"
      >
        <Download className="tb-ico" aria-hidden="true" />
        <span>Installa App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          className="tb-btn"
          onClick={() => setShowIOSGuide(true)}
          title="Istruzioni per installare su iPhone o iPad"
        >
          <span>Installa su iOS</span>
        </button>
        {showIOSGuide && (
          <div className="ios-guide-backdrop no-print" role="dialog" aria-modal="true" aria-label="Installazione su iOS">
            <div className="ios-guide-card">
              <div className="site-dialog-head">
                <h3>Installa su iPhone / iPad</h3>
                <button
                  type="button"
                  className="site-dialog-x"
                  aria-label="Chiudi guida iOS"
                  onClick={() => setShowIOSGuide(false)}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
              <p>
                1. Tocca il pulsante <strong>Condividi</strong> nella barra di Safari.
                <br />
                2. Scorri e seleziona <strong>Aggiungi alla schermata Home</strong>.
              </p>
              <button
                type="button"
                className="site-pill-btn main"
                onClick={() => setShowIOSGuide(false)}
              >
                Ho capito
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="offline-banner no-print" role="status" aria-live="polite">
      <WifiOff className="tb-ico" aria-hidden="true" />
      <span>Modalità offline attiva — lo strumento continua a funzionare in locale.</span>
    </div>
  );
};
