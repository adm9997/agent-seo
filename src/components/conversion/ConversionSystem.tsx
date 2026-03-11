import React, { useState, useCallback, lazy, Suspense } from 'react';
import SocialProofNotifications from './SocialProofNotifications';
import LiveActivityBanner from './LiveActivityBanner';
import WhatsAppProactivePrompt from './WhatsAppProactivePrompt';
import ScrollTracker from './ScrollTracker';

const OfferPopup = lazy(() => import('./OfferPopup'));
const ExitIntentPopup = lazy(() => import('./ExitIntentPopup'));

/**
 * IACConversionSystem - Manages all conversion optimization elements.
 * Max 1 popup at a time. Priority: social proof → activity → offer → exit.
 * Namespaced under window.IACConversionSystem.
 */
const ConversionSystem = () => {
  const [popupActive, setPopupActive] = useState(false);

  const handlePopupShow = useCallback(() => {
    setPopupActive(true);
  }, []);

  return (
    <>
      {/* Always-on elements */}
      <SocialProofNotifications />
      <LiveActivityBanner />
      <WhatsAppProactivePrompt />
      <ScrollTracker />

      {/* Popups - max 1 at a time */}
      <Suspense fallback={null}>
        <OfferPopup canShow={!popupActive} onShow={handlePopupShow} />
        <ExitIntentPopup canShow={!popupActive} onShow={handlePopupShow} />
      </Suspense>
    </>
  );
};

export default ConversionSystem;
