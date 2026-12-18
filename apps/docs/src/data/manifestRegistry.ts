import type * as React from "react";

import { AtelierNavbar as Comp_AtelierNavbar } from "../../../../components/navigation/atelier-navbar";
import { GlassFloatingDock as Comp_GlassFloatingDock } from "../../../../components/navigation/glass-floating-dock";
import { ObsidianSidebar as Comp_ObsidianSidebar } from "../../../../components/navigation/obsidian-sidebar";
import { CollapsibleRail as Comp_CollapsibleRail } from "../../../../components/navigation/collapsible-rail";
import { EditorialBreadcrumb as Comp_EditorialBreadcrumb } from "../../../../components/navigation/editorial-breadcrumb";
import { ChampagneTabs as Comp_ChampagneTabs } from "../../../../components/navigation/champagne-tabs";
import { VerticalIndexTabs as Comp_VerticalIndexTabs } from "../../../../components/navigation/vertical-index-tabs";
import { SegmentedPillBar as Comp_SegmentedPillBar } from "../../../../components/navigation/segmented-pill-bar";
import { PaginationMinimal as Comp_PaginationMinimal } from "../../../../components/navigation/pagination-minimal";
import { GoldRingStepper as Comp_GoldRingStepper } from "../../../../components/navigation/gold-ring-stepper";
import { MegaMenuGlass as Comp_MegaMenuGlass } from "../../../../components/navigation/mega-menu-glass";
import { MobileDrawerNav as Comp_MobileDrawerNav } from "../../../../components/navigation/mobile-drawer-nav";
import { AtelierInput as Comp_AtelierInput } from "../../../../components/forms/atelier-input";
import { FloatingLabelField as Comp_FloatingLabelField } from "../../../../components/forms/floating-label-field";
import { LuxuryTextarea as Comp_LuxuryTextarea } from "../../../../components/forms/luxury-textarea";
import { CurrencyAmountInput as Comp_CurrencyAmountInput } from "../../../../components/forms/currency-amount-input";
import { PasswordRevealInput as Comp_PasswordRevealInput } from "../../../../components/forms/password-reveal-input";
import { OtpPinGrid as Comp_OtpPinGrid } from "../../../../components/forms/otp-pin-grid";
import { SearchableCombobox as Comp_SearchableCombobox } from "../../../../components/forms/searchable-combobox";
import { MultiSelectChips as Comp_MultiSelectChips } from "../../../../components/forms/multi-select-chips";
import { TactileCheckbox as Comp_TactileCheckbox } from "../../../../components/forms/tactile-checkbox";
import { GlowingPillSwitch as Comp_GlowingPillSwitch } from "../../../../components/forms/glowing-pill-switch";
import { ChampagneRangeSlider as Comp_ChampagneRangeSlider } from "../../../../components/forms/champagne-range-slider";
import { DropzoneFolio as Comp_DropzoneFolio } from "../../../../components/forms/dropzone-folio";
import { GalleryBentoCard as Comp_GalleryBentoCard } from "../../../../components/data-display/gallery-bento-card";
import { MetallicVipCard as Comp_MetallicVipCard } from "../../../../components/data-display/metallic-vip-card";
import { HolographicTiltCard as Comp_HolographicTiltCard } from "../../../../components/data-display/holographic-tilt-card";
import { EditorialAccordion as Comp_EditorialAccordion } from "../../../../components/data-display/editorial-accordion";
import { LuxuryDataTable as Comp_LuxuryDataTable } from "../../../../components/data-display/luxury-data-table";
import { KpiMetricTile as Comp_KpiMetricTile } from "../../../../components/data-display/kpi-metric-tile";
import { ActivityTimeline as Comp_ActivityTimeline } from "../../../../components/data-display/activity-timeline";
import { CollectionProgressList as Comp_CollectionProgressList } from "../../../../components/data-display/collection-progress-list";
import { LuxuryLeaderboard as Comp_LuxuryLeaderboard } from "../../../../components/data-display/luxury-leaderboard";
import { DescriptionLedger as Comp_DescriptionLedger } from "../../../../components/data-display/description-ledger";
import { AvatarMonogramGroup as Comp_AvatarMonogramGroup } from "../../../../components/data-display/avatar-monogram-group";
import { EmptyAtelierState as Comp_EmptyAtelierState } from "../../../../components/data-display/empty-atelier-state";
import { GlassToastBanner as Comp_GlassToastBanner } from "../../../../components/feedback/glass-toast-banner";
import { ObsidianAlertBar as Comp_ObsidianAlertBar } from "../../../../components/feedback/obsidian-alert-bar";
import { RadialGaugeRing as Comp_RadialGaugeRing } from "../../../../components/feedback/radial-gauge-ring";
import { ChampagneProgressBar as Comp_ChampagneProgressBar } from "../../../../components/feedback/champagne-progress-bar";
import { LogoTraceSpinner as Comp_LogoTraceSpinner } from "../../../../components/feedback/logo-trace-spinner";
import { ShimmerSkeletonCard as Comp_ShimmerSkeletonCard } from "../../../../components/feedback/shimmer-skeleton-card";
import { InlineValidationNote as Comp_InlineValidationNote } from "../../../../components/feedback/inline-validation-note";
import { HoldToConfirmGuard as Comp_HoldToConfirmGuard } from "../../../../components/feedback/hold-to-confirm-guard";
import { LiveStatusPulse as Comp_LiveStatusPulse } from "../../../../components/feedback/live-status-pulse";
import { UploadProgressPill as Comp_UploadProgressPill } from "../../../../components/feedback/upload-progress-pill";
import { QuotaMeterRing as Comp_QuotaMeterRing } from "../../../../components/feedback/quota-meter-ring";
import { SystemHealthBadge as Comp_SystemHealthBadge } from "../../../../components/feedback/system-health-badge";
import { ObsidianDialogModal as Comp_ObsidianDialogModal } from "../../../../components/overlays/obsidian-dialog-modal";
import { LiquidGlassSheet as Comp_LiquidGlassSheet } from "../../../../components/overlays/liquid-glass-sheet";
import { SlideOverDrawer as Comp_SlideOverDrawer } from "../../../../components/overlays/slide-over-drawer";
import { DestructiveConfirmDialog as Comp_DestructiveConfirmDialog } from "../../../../components/overlays/destructive-confirm-dialog";
import { CommandPaletteK as Comp_CommandPaletteK } from "../../../../components/overlays/command-palette-k";
import { FrostedPopover as Comp_FrostedPopover } from "../../../../components/overlays/frosted-popover";
import { UserHoverCard as Comp_UserHoverCard } from "../../../../components/overlays/user-hover-card";
import { OpticalTooltip as Comp_OpticalTooltip } from "../../../../components/overlays/optical-tooltip";
import { MediaLightboxViewer as Comp_MediaLightboxViewer } from "../../../../components/overlays/media-lightbox-viewer";
import { ContextActionMenu as Comp_ContextActionMenu } from "../../../../components/overlays/context-action-menu";
import { DropdownGoldTrim as Comp_DropdownGoldTrim } from "../../../../components/overlays/dropdown-gold-trim";
import { AnnouncementModal as Comp_AnnouncementModal } from "../../../../components/overlays/announcement-modal";
import { ProductAtelierCard as Comp_ProductAtelierCard } from "../../../../components/commerce/product-atelier-card";
import { ProductGalleryZoom as Comp_ProductGalleryZoom } from "../../../../components/commerce/product-gallery-zoom";
import { VariantSwatchPicker as Comp_VariantSwatchPicker } from "../../../../components/commerce/variant-swatch-picker";
import { LuxuryCartDrawer as Comp_LuxuryCartDrawer } from "../../../../components/commerce/luxury-cart-drawer";
import { CheckoutSummaryCard as Comp_CheckoutSummaryCard } from "../../../../components/commerce/checkout-summary-card";
import { OrderTrackingStepper as Comp_OrderTrackingStepper } from "../../../../components/commerce/order-tracking-stepper";
import { WishlistBookmarkPill as Comp_WishlistBookmarkPill } from "../../../../components/commerce/wishlist-bookmark-pill";
import { PriceComparisonRow as Comp_PriceComparisonRow } from "../../../../components/commerce/price-comparison-row";
import { ReviewRatingCard as Comp_ReviewRatingCard } from "../../../../components/commerce/review-rating-card";
import { PromoVoucherInput as Comp_PromoVoucherInput } from "../../../../components/commerce/promo-voucher-input";
import { SizeGuideMatrix as Comp_SizeGuideMatrix } from "../../../../components/commerce/size-guide-matrix";
import { StockScarcityBadge as Comp_StockScarcityBadge } from "../../../../components/commerce/stock-scarcity-badge";
import { ResponsiveArtImage as Comp_ResponsiveArtImage } from "../../../../components/media/responsive-art-image";
import { MasonryMediaGrid as Comp_MasonryMediaGrid } from "../../../../components/media/masonry-media-grid";
import { VideoAtelierPlayer as Comp_VideoAtelierPlayer } from "../../../../components/media/video-atelier-player";
import { VinylAudioPlayer as Comp_VinylAudioPlayer } from "../../../../components/media/vinyl-audio-player";
import { CassetteDeckWidget as Comp_CassetteDeckWidget } from "../../../../components/media/cassette-deck-widget";
import { BeforeAfterReveal as Comp_BeforeAfterReveal } from "../../../../components/media/before-after-reveal";
import { AvatarCropStudio as Comp_AvatarCropStudio } from "../../../../components/media/avatar-crop-studio";
import { PdfDossierViewer as Comp_PdfDossierViewer } from "../../../../components/media/pdf-dossier-viewer";
import { CarouselEditorial as Comp_CarouselEditorial } from "../../../../components/media/carousel-editorial";
import { WaveformVisualizer as Comp_WaveformVisualizer } from "../../../../components/media/waveform-visualizer";
import { VideoThumbnailPlay as Comp_VideoThumbnailPlay } from "../../../../components/media/video-thumbnail-play";
import { LightboxFilmstrip as Comp_LightboxFilmstrip } from "../../../../components/media/lightbox-filmstrip";
import { SerifHeroBadge as Comp_SerifHeroBadge } from "../../../../components/marketing/serif-hero-badge";
import { FeatureBentoTile as Comp_FeatureBentoTile } from "../../../../components/marketing/feature-bento-tile";
import { PricingTierGlass as Comp_PricingTierGlass } from "../../../../components/marketing/pricing-tier-glass";
import { TestimonialQuoteCard as Comp_TestimonialQuoteCard } from "../../../../components/marketing/testimonial-quote-card";
import { LogoCloudMonochrome as Comp_LogoCloudMonochrome } from "../../../../components/marketing/logo-cloud-monochrome";
import { StatHighlightRow as Comp_StatHighlightRow } from "../../../../components/marketing/stat-highlight-row";
import { NewsletterChampagneBar as Comp_NewsletterChampagneBar } from "../../../../components/marketing/newsletter-champagne-bar";
import { FaqAccordionList as Comp_FaqAccordionList } from "../../../../components/marketing/faq-accordion-list";
import { CtaObsidianBanner as Comp_CtaObsidianBanner } from "../../../../components/marketing/cta-obsidian-banner";
import { IntegrationOrbitCard as Comp_IntegrationOrbitCard } from "../../../../components/marketing/integration-orbit-card";
import { TeamPortraitCard as Comp_TeamPortraitCard } from "../../../../components/marketing/team-portrait-card";
import { PressMentionStrip as Comp_PressMentionStrip } from "../../../../components/marketing/press-mention-strip";
import { AnalyticsSparklineCard as Comp_AnalyticsSparklineCard } from "../../../../components/dashboard/analytics-sparkline-card";
import { RevenueAreaChart as Comp_RevenueAreaChart } from "../../../../components/dashboard/revenue-area-chart";
import { ShiftCoverageDonut as Comp_ShiftCoverageDonut } from "../../../../components/dashboard/shift-coverage-donut";
import { FintechWalletCard as Comp_FintechWalletCard } from "../../../../components/dashboard/fintech-wallet-card";
import { CrmTaskRow as Comp_CrmTaskRow } from "../../../../components/dashboard/crm-task-row";
import { CalendarWeekStrip as Comp_CalendarWeekStrip } from "../../../../components/dashboard/calendar-week-strip";
import { NotificationFeedItem as Comp_NotificationFeedItem } from "../../../../components/dashboard/notification-feed-item";
import { ApiKeyTokenRow as Comp_ApiKeyTokenRow } from "../../../../components/dashboard/api-key-token-row";
import { BillingInvoiceRow as Comp_BillingInvoiceRow } from "../../../../components/dashboard/billing-invoice-row";
import { UsageQuotaBar as Comp_UsageQuotaBar } from "../../../../components/dashboard/usage-quota-bar";
import { QuickActionGrid as Comp_QuickActionGrid } from "../../../../components/dashboard/quick-action-grid";
import { AuditLogEntry as Comp_AuditLogEntry } from "../../../../components/dashboard/audit-log-entry";
import { SplitGlassLogin as Comp_SplitGlassLogin } from "../../../../components/auth/split-glass-login";
import { RegistrationAtelierForm as Comp_RegistrationAtelierForm } from "../../../../components/auth/registration-atelier-form";
import { ForgotPasswordCard as Comp_ForgotPasswordCard } from "../../../../components/auth/forgot-password-card";
import { ResetPasswordCard as Comp_ResetPasswordCard } from "../../../../components/auth/reset-password-card";
import { TwoFactorTotpCard as Comp_TwoFactorTotpCard } from "../../../../components/auth/two-factor-totp-card";
import { PasskeyBiometricPrompt as Comp_PasskeyBiometricPrompt } from "../../../../components/auth/passkey-biometric-prompt";
import { SocialOauthButtons as Comp_SocialOauthButtons } from "../../../../components/auth/social-oauth-buttons";
import { EmailVerificationState as Comp_EmailVerificationState } from "../../../../components/auth/email-verification-state";
import { MagicLinkSentCard as Comp_MagicLinkSentCard } from "../../../../components/auth/magic-link-sent-card";
import { SessionLockScreen as Comp_SessionLockScreen } from "../../../../components/auth/session-lock-screen";
import { DeviceTrustBanner as Comp_DeviceTrustBanner } from "../../../../components/auth/device-trust-banner";
import { RoleInviteCard as Comp_RoleInviteCard } from "../../../../components/auth/role-invite-card";

import { HeroEditorialSerif as Lay_HeroEditorialSerif } from "../../../../layouts/hero/hero-editorial-serif";
import { HeroSplitAtelier as Lay_HeroSplitAtelier } from "../../../../layouts/hero/hero-split-atelier";
import { HeroLiquidGlass as Lay_HeroLiquidGlass } from "../../../../layouts/hero/hero-liquid-glass";
import { HeroObsidianShowcase as Lay_HeroObsidianShowcase } from "../../../../layouts/hero/hero-obsidian-showcase";
import { HeroVideoBackdrop as Lay_HeroVideoBackdrop } from "../../../../layouts/hero/hero-video-backdrop";
import { HeroMinimalMonogram as Lay_HeroMinimalMonogram } from "../../../../layouts/hero/hero-minimal-monogram";
import { HeroLuxuryLookbook as Lay_HeroLuxuryLookbook } from "../../../../layouts/hero/hero-luxury-lookbook";
import { HeroProductLaunch as Lay_HeroProductLaunch } from "../../../../layouts/hero/hero-product-launch";
import { FeaturesBentoAsymmetric as Lay_FeaturesBentoAsymmetric } from "../../../../layouts/features/features-bento-asymmetric";
import { FeaturesThreeColumnHairline as Lay_FeaturesThreeColumnHairline } from "../../../../layouts/features/features-three-column-hairline";
import { FeaturesEditorialNumbered as Lay_FeaturesEditorialNumbered } from "../../../../layouts/features/features-editorial-numbered";
import { FeaturesGlassCards as Lay_FeaturesGlassCards } from "../../../../layouts/features/features-glass-cards";
import { FeaturesInteractiveTabs as Lay_FeaturesInteractiveTabs } from "../../../../layouts/features/features-interactive-tabs";
import { FeaturesComparisonMatrix as Lay_FeaturesComparisonMatrix } from "../../../../layouts/features/features-comparison-matrix";
import { FeaturesTimelineCraft as Lay_FeaturesTimelineCraft } from "../../../../layouts/features/features-timeline-craft";
import { FeaturesIconGrid as Lay_FeaturesIconGrid } from "../../../../layouts/features/features-icon-grid";
import { PricingGlassThreeTier as Lay_PricingGlassThreeTier } from "../../../../layouts/pricing/pricing-glass-three-tier";
import { PricingObsidianGold as Lay_PricingObsidianGold } from "../../../../layouts/pricing/pricing-obsidian-gold";
import { PricingAnnualToggle as Lay_PricingAnnualToggle } from "../../../../layouts/pricing/pricing-annual-toggle";
import { PricingEnterpriseSplit as Lay_PricingEnterpriseSplit } from "../../../../layouts/pricing/pricing-enterprise-split";
import { PricingMinimalCards as Lay_PricingMinimalCards } from "../../../../layouts/pricing/pricing-minimal-cards";
import { PricingUsageCalculator as Lay_PricingUsageCalculator } from "../../../../layouts/pricing/pricing-usage-calculator";
import { PricingFeatureTable as Lay_PricingFeatureTable } from "../../../../layouts/pricing/pricing-feature-table";
import { PricingConciergeRetainer as Lay_PricingConciergeRetainer } from "../../../../layouts/pricing/pricing-concierge-retainer";
import { TestimonialsEditorialQuote as Lay_TestimonialsEditorialQuote } from "../../../../layouts/testimonials/testimonials-editorial-quote";
import { TestimonialsThreeUpCards as Lay_TestimonialsThreeUpCards } from "../../../../layouts/testimonials/testimonials-three-up-cards";
import { TestimonialsPortraitSplit as Lay_TestimonialsPortraitSplit } from "../../../../layouts/testimonials/testimonials-portrait-split";
import { TestimonialsMarqueeStrip as Lay_TestimonialsMarqueeStrip } from "../../../../layouts/testimonials/testimonials-marquee-strip";
import { TestimonialsCaseStudyCard as Lay_TestimonialsCaseStudyCard } from "../../../../layouts/testimonials/testimonials-case-study-card";
import { TestimonialsPressWall as Lay_TestimonialsPressWall } from "../../../../layouts/testimonials/testimonials-press-wall";
import { TestimonialsRatingGrid as Lay_TestimonialsRatingGrid } from "../../../../layouts/testimonials/testimonials-rating-grid";
import { TestimonialsVideoStory as Lay_TestimonialsVideoStory } from "../../../../layouts/testimonials/testimonials-video-story";
import { CtaObsidianChampagne as Lay_CtaObsidianChampagne } from "../../../../layouts/cta/cta-obsidian-champagne";
import { CtaLiquidGlassPill as Lay_CtaLiquidGlassPill } from "../../../../layouts/cta/cta-liquid-glass-pill";
import { CtaSplitNewsletter as Lay_CtaSplitNewsletter } from "../../../../layouts/cta/cta-split-newsletter";
import { CtaMinimalHairline as Lay_CtaMinimalHairline } from "../../../../layouts/cta/cta-minimal-hairline";
import { CtaPrivateAccess as Lay_CtaPrivateAccess } from "../../../../layouts/cta/cta-private-access";
import { CtaConciergeBooking as Lay_CtaConciergeBooking } from "../../../../layouts/cta/cta-concierge-booking";
import { CtaAppDownload as Lay_CtaAppDownload } from "../../../../layouts/cta/cta-app-download";
import { CtaFloatingBanner as Lay_CtaFloatingBanner } from "../../../../layouts/cta/cta-floating-banner";
import { FooterAtelierFourCol as Lay_FooterAtelierFourCol } from "../../../../layouts/footer/footer-atelier-four-col";
import { FooterMinimalSingleRow as Lay_FooterMinimalSingleRow } from "../../../../layouts/footer/footer-minimal-single-row";
import { FooterObsidianNewsletter as Lay_FooterObsidianNewsletter } from "../../../../layouts/footer/footer-obsidian-newsletter";
import { FooterEditorialIndex as Lay_FooterEditorialIndex } from "../../../../layouts/footer/footer-editorial-index";
import { FooterGlassFloating as Lay_FooterGlassFloating } from "../../../../layouts/footer/footer-glass-floating";
import { FooterLuxuryMaison as Lay_FooterLuxuryMaison } from "../../../../layouts/footer/footer-luxury-maison";
import { FooterCompactLegal as Lay_FooterCompactLegal } from "../../../../layouts/footer/footer-compact-legal";
import { FooterMultiRegion as Lay_FooterMultiRegion } from "../../../../layouts/footer/footer-multi-region";
import { HeaderFloatingGlassDock as Lay_HeaderFloatingGlassDock } from "../../../../layouts/header/header-floating-glass-dock";
import { HeaderEditorialMasthead as Lay_HeaderEditorialMasthead } from "../../../../layouts/header/header-editorial-masthead";
import { HeaderMegaMenuServices as Lay_HeaderMegaMenuServices } from "../../../../layouts/header/header-mega-menu-services";
import { HeaderMinimalMonogram as Lay_HeaderMinimalMonogram } from "../../../../layouts/header/header-minimal-monogram";
import { HeaderCommerceSearch as Lay_HeaderCommerceSearch } from "../../../../layouts/header/header-commerce-search";
import { HeaderObsidianSticky as Lay_HeaderObsidianSticky } from "../../../../layouts/header/header-obsidian-sticky";
import { HeaderSplitCta as Lay_HeaderSplitCta } from "../../../../layouts/header/header-split-cta";
import { HeaderTransparentHero as Lay_HeaderTransparentHero } from "../../../../layouts/header/header-transparent-hero";
import { GalleryBentoConcentric as Lay_GalleryBentoConcentric } from "../../../../layouts/gallery/gallery-bento-concentric";
import { GalleryMasonryEditorial as Lay_GalleryMasonryEditorial } from "../../../../layouts/gallery/gallery-masonry-editorial";
import { GalleryLookbookGrid as Lay_GalleryLookbookGrid } from "../../../../layouts/gallery/gallery-lookbook-grid";
import { GalleryHorizontalFilmstrip as Lay_GalleryHorizontalFilmstrip } from "../../../../layouts/gallery/gallery-horizontal-filmstrip";
import { GalleryLightboxShowcase as Lay_GalleryLightboxShowcase } from "../../../../layouts/gallery/gallery-lightbox-showcase";
import { GalleryArchitecturalPlates as Lay_GalleryArchitecturalPlates } from "../../../../layouts/gallery/gallery-architectural-plates";
import { GalleryWatchMacro as Lay_GalleryWatchMacro } from "../../../../layouts/gallery/gallery-watch-macro";
import { GalleryBeforeAfter as Lay_GalleryBeforeAfter } from "../../../../layouts/gallery/gallery-before-after";
import { DashboardObsidianWealth as Lay_DashboardObsidianWealth } from "../../../../layouts/dashboard-shells/dashboard-obsidian-wealth";
import { DashboardLiquidGlassAi as Lay_DashboardLiquidGlassAi } from "../../../../layouts/dashboard-shells/dashboard-liquid-glass-ai";
import { DashboardIvoryAtelier as Lay_DashboardIvoryAtelier } from "../../../../layouts/dashboard-shells/dashboard-ivory-atelier";
import { DashboardEmeraldCrm as Lay_DashboardEmeraldCrm } from "../../../../layouts/dashboard-shells/dashboard-emerald-crm";
import { DashboardClinicalRoster as Lay_DashboardClinicalRoster } from "../../../../layouts/dashboard-shells/dashboard-clinical-roster";
import { DashboardStoreAnalytics as Lay_DashboardStoreAnalytics } from "../../../../layouts/dashboard-shells/dashboard-store-analytics";
import { DashboardTeamBento as Lay_DashboardTeamBento } from "../../../../layouts/dashboard-shells/dashboard-team-bento";
import { DashboardExecutiveSummary as Lay_DashboardExecutiveSummary } from "../../../../layouts/dashboard-shells/dashboard-executive-summary";
import { AuthSplitEspressoGlass as Lay_AuthSplitEspressoGlass } from "../../../../layouts/auth-pages/auth-split-espresso-glass";
import { AuthMinimalIvory as Lay_AuthMinimalIvory } from "../../../../layouts/auth-pages/auth-minimal-ivory";
import { AuthObsidianVault as Lay_AuthObsidianVault } from "../../../../layouts/auth-pages/auth-obsidian-vault";
import { AuthPasskeyBiometric as Lay_AuthPasskeyBiometric } from "../../../../layouts/auth-pages/auth-passkey-biometric";
import { AuthTwoFactorPin as Lay_AuthTwoFactorPin } from "../../../../layouts/auth-pages/auth-two-factor-pin";
import { AuthOnboardingStepper as Lay_AuthOnboardingStepper } from "../../../../layouts/auth-pages/auth-onboarding-stepper";
import { AuthInvitationAccept as Lay_AuthInvitationAccept } from "../../../../layouts/auth-pages/auth-invitation-accept";
import { AuthSessionTimeout as Lay_AuthSessionTimeout } from "../../../../layouts/auth-pages/auth-session-timeout";
import { ProductLuxuryFlagship as Lay_ProductLuxuryFlagship } from "../../../../layouts/product-pages/product-luxury-flagship";
import { ProductHorologySpec as Lay_ProductHorologySpec } from "../../../../layouts/product-pages/product-horology-spec";
import { ProductFashionEditorial as Lay_ProductFashionEditorial } from "../../../../layouts/product-pages/product-fashion-editorial";
import { ProductJewelryLoupe as Lay_ProductJewelryLoupe } from "../../../../layouts/product-pages/product-jewelry-loupe";
import { ProductSplitGalleryBuy as Lay_ProductSplitGalleryBuy } from "../../../../layouts/product-pages/product-split-gallery-buy";
import { ProductConfiguratorSwatch as Lay_ProductConfiguratorSwatch } from "../../../../layouts/product-pages/product-configurator-swatch";
import { ProductLimitedEdition as Lay_ProductLimitedEdition } from "../../../../layouts/product-pages/product-limited-edition";
import { ProductDigitalLicense as Lay_ProductDigitalLicense } from "../../../../layouts/product-pages/product-digital-license";
import { CheckoutTwoColAtelier as Lay_CheckoutTwoColAtelier } from "../../../../layouts/checkout/checkout-two-col-atelier";
import { CheckoutGlassSummary as Lay_CheckoutGlassSummary } from "../../../../layouts/checkout/checkout-glass-summary";
import { CheckoutExpressApplePay as Lay_CheckoutExpressApplePay } from "../../../../layouts/checkout/checkout-express-apple-pay";
import { CheckoutSteppedConcierge as Lay_CheckoutSteppedConcierge } from "../../../../layouts/checkout/checkout-stepped-concierge";
import { CheckoutOrderConfirmed as Lay_CheckoutOrderConfirmed } from "../../../../layouts/checkout/checkout-order-confirmed";
import { CheckoutSubscriptionUpgrade as Lay_CheckoutSubscriptionUpgrade } from "../../../../layouts/checkout/checkout-subscription-upgrade";
import { CheckoutGiftWrapping as Lay_CheckoutGiftWrapping } from "../../../../layouts/checkout/checkout-gift-wrapping";
import { CheckoutWireEscrow as Lay_CheckoutWireEscrow } from "../../../../layouts/checkout/checkout-wire-escrow";
import { BlogEditorialJournal as Lay_BlogEditorialJournal } from "../../../../layouts/blog/blog-editorial-journal";
import { BlogArticleReadingView as Lay_BlogArticleReadingView } from "../../../../layouts/blog/blog-article-reading-view";
import { BlogMagazineGrid as Lay_BlogMagazineGrid } from "../../../../layouts/blog/blog-magazine-grid";
import { BlogAuthorDossier as Lay_BlogAuthorDossier } from "../../../../layouts/blog/blog-author-dossier";
import { BlogFeaturedEssay as Lay_BlogFeaturedEssay } from "../../../../layouts/blog/blog-featured-essay";
import { BlogArchiveIndex as Lay_BlogArchiveIndex } from "../../../../layouts/blog/blog-archive-index";
import { BlogNewsletterIssue as Lay_BlogNewsletterIssue } from "../../../../layouts/blog/blog-newsletter-issue";
import { BlogPodcastNotes as Lay_BlogPodcastNotes } from "../../../../layouts/blog/blog-podcast-notes";
import { AboutMaisonHeritage as Lay_AboutMaisonHeritage } from "../../../../layouts/about/about-maison-heritage";
import { AboutDesignPhilosophy as Lay_AboutDesignPhilosophy } from "../../../../layouts/about/about-design-philosophy";
import { AboutLeadershipPortraits as Lay_AboutLeadershipPortraits } from "../../../../layouts/about/about-leadership-portraits";
import { AboutAtelierWorkshop as Lay_AboutAtelierWorkshop } from "../../../../layouts/about/about-atelier-workshop";
import { AboutSustainabilityPledge as Lay_AboutSustainabilityPledge } from "../../../../layouts/about/about-sustainability-pledge";
import { AboutTimelineMilestones as Lay_AboutTimelineMilestones } from "../../../../layouts/about/about-timeline-milestones";
import { AboutPressKit as Lay_AboutPressKit } from "../../../../layouts/about/about-press-kit";
import { AboutCareersStudio as Lay_AboutCareersStudio } from "../../../../layouts/about/about-careers-studio";
import { ContactConciergeDesk as Lay_ContactConciergeDesk } from "../../../../layouts/contact/contact-concierge-desk";
import { ContactSplitMapForm as Lay_ContactSplitMapForm } from "../../../../layouts/contact/contact-split-map-form";
import { ContactPrivateAppointment as Lay_ContactPrivateAppointment } from "../../../../layouts/contact/contact-private-appointment";
import { ContactPressInquiries as Lay_ContactPressInquiries } from "../../../../layouts/contact/contact-press-inquiries";
import { ContactBoutiqueLocator as Lay_ContactBoutiqueLocator } from "../../../../layouts/contact/contact-boutique-locator";
import { ContactSupportTriage as Lay_ContactSupportTriage } from "../../../../layouts/contact/contact-support-triage";
import { ContactVipHotline as Lay_ContactVipHotline } from "../../../../layouts/contact/contact-vip-hotline";
import { ContactMinimalCard as Lay_ContactMinimalCard } from "../../../../layouts/contact/contact-minimal-card";

export const MANIFEST_COMPONENT_MAP: Record<
  string,
  React.ComponentType<any>
> = {
  "atelier-navbar": Comp_AtelierNavbar,
  "glass-floating-dock": Comp_GlassFloatingDock,
  "obsidian-sidebar": Comp_ObsidianSidebar,
  "collapsible-rail": Comp_CollapsibleRail,
  "editorial-breadcrumb": Comp_EditorialBreadcrumb,
  "champagne-tabs": Comp_ChampagneTabs,
  "vertical-index-tabs": Comp_VerticalIndexTabs,
  "segmented-pill-bar": Comp_SegmentedPillBar,
  "pagination-minimal": Comp_PaginationMinimal,
  "gold-ring-stepper": Comp_GoldRingStepper,
  "mega-menu-glass": Comp_MegaMenuGlass,
  "mobile-drawer-nav": Comp_MobileDrawerNav,
  "atelier-input": Comp_AtelierInput,
  "floating-label-field": Comp_FloatingLabelField,
  "luxury-textarea": Comp_LuxuryTextarea,
  "currency-amount-input": Comp_CurrencyAmountInput,
  "password-reveal-input": Comp_PasswordRevealInput,
  "otp-pin-grid": Comp_OtpPinGrid,
  "searchable-combobox": Comp_SearchableCombobox,
  "multi-select-chips": Comp_MultiSelectChips,
  "tactile-checkbox": Comp_TactileCheckbox,
  "glowing-pill-switch": Comp_GlowingPillSwitch,
  "champagne-range-slider": Comp_ChampagneRangeSlider,
  "dropzone-folio": Comp_DropzoneFolio,
  "gallery-bento-card": Comp_GalleryBentoCard,
  "metallic-vip-card": Comp_MetallicVipCard,
  "holographic-tilt-card": Comp_HolographicTiltCard,
  "editorial-accordion": Comp_EditorialAccordion,
  "luxury-data-table": Comp_LuxuryDataTable,
  "kpi-metric-tile": Comp_KpiMetricTile,
  "activity-timeline": Comp_ActivityTimeline,
  "collection-progress-list": Comp_CollectionProgressList,
  "luxury-leaderboard": Comp_LuxuryLeaderboard,
  "description-ledger": Comp_DescriptionLedger,
  "avatar-monogram-group": Comp_AvatarMonogramGroup,
  "empty-atelier-state": Comp_EmptyAtelierState,
  "glass-toast-banner": Comp_GlassToastBanner,
  "obsidian-alert-bar": Comp_ObsidianAlertBar,
  "radial-gauge-ring": Comp_RadialGaugeRing,
  "champagne-progress-bar": Comp_ChampagneProgressBar,
  "logo-trace-spinner": Comp_LogoTraceSpinner,
  "shimmer-skeleton-card": Comp_ShimmerSkeletonCard,
  "inline-validation-note": Comp_InlineValidationNote,
  "hold-to-confirm-guard": Comp_HoldToConfirmGuard,
  "live-status-pulse": Comp_LiveStatusPulse,
  "upload-progress-pill": Comp_UploadProgressPill,
  "quota-meter-ring": Comp_QuotaMeterRing,
  "system-health-badge": Comp_SystemHealthBadge,
  "obsidian-dialog-modal": Comp_ObsidianDialogModal,
  "liquid-glass-sheet": Comp_LiquidGlassSheet,
  "slide-over-drawer": Comp_SlideOverDrawer,
  "destructive-confirm-dialog": Comp_DestructiveConfirmDialog,
  "command-palette-k": Comp_CommandPaletteK,
  "frosted-popover": Comp_FrostedPopover,
  "user-hover-card": Comp_UserHoverCard,
  "optical-tooltip": Comp_OpticalTooltip,
  "media-lightbox-viewer": Comp_MediaLightboxViewer,
  "context-action-menu": Comp_ContextActionMenu,
  "dropdown-gold-trim": Comp_DropdownGoldTrim,
  "announcement-modal": Comp_AnnouncementModal,
  "product-atelier-card": Comp_ProductAtelierCard,
  "product-gallery-zoom": Comp_ProductGalleryZoom,
  "variant-swatch-picker": Comp_VariantSwatchPicker,
  "luxury-cart-drawer": Comp_LuxuryCartDrawer,
  "checkout-summary-card": Comp_CheckoutSummaryCard,
  "order-tracking-stepper": Comp_OrderTrackingStepper,
  "wishlist-bookmark-pill": Comp_WishlistBookmarkPill,
  "price-comparison-row": Comp_PriceComparisonRow,
  "review-rating-card": Comp_ReviewRatingCard,
  "promo-voucher-input": Comp_PromoVoucherInput,
  "size-guide-matrix": Comp_SizeGuideMatrix,
  "stock-scarcity-badge": Comp_StockScarcityBadge,
  "responsive-art-image": Comp_ResponsiveArtImage,
  "masonry-media-grid": Comp_MasonryMediaGrid,
  "video-atelier-player": Comp_VideoAtelierPlayer,
  "vinyl-audio-player": Comp_VinylAudioPlayer,
  "cassette-deck-widget": Comp_CassetteDeckWidget,
  "before-after-reveal": Comp_BeforeAfterReveal,
  "avatar-crop-studio": Comp_AvatarCropStudio,
  "pdf-dossier-viewer": Comp_PdfDossierViewer,
  "carousel-editorial": Comp_CarouselEditorial,
  "waveform-visualizer": Comp_WaveformVisualizer,
  "video-thumbnail-play": Comp_VideoThumbnailPlay,
  "lightbox-filmstrip": Comp_LightboxFilmstrip,
  "serif-hero-badge": Comp_SerifHeroBadge,
  "feature-bento-tile": Comp_FeatureBentoTile,
  "pricing-tier-glass": Comp_PricingTierGlass,
  "testimonial-quote-card": Comp_TestimonialQuoteCard,
  "logo-cloud-monochrome": Comp_LogoCloudMonochrome,
  "stat-highlight-row": Comp_StatHighlightRow,
  "newsletter-champagne-bar": Comp_NewsletterChampagneBar,
  "faq-accordion-list": Comp_FaqAccordionList,
  "cta-obsidian-banner": Comp_CtaObsidianBanner,
  "integration-orbit-card": Comp_IntegrationOrbitCard,
  "team-portrait-card": Comp_TeamPortraitCard,
  "press-mention-strip": Comp_PressMentionStrip,
  "analytics-sparkline-card": Comp_AnalyticsSparklineCard,
  "revenue-area-chart": Comp_RevenueAreaChart,
  "shift-coverage-donut": Comp_ShiftCoverageDonut,
  "fintech-wallet-card": Comp_FintechWalletCard,
  "crm-task-row": Comp_CrmTaskRow,
  "calendar-week-strip": Comp_CalendarWeekStrip,
  "notification-feed-item": Comp_NotificationFeedItem,
  "api-key-token-row": Comp_ApiKeyTokenRow,
  "billing-invoice-row": Comp_BillingInvoiceRow,
  "usage-quota-bar": Comp_UsageQuotaBar,
  "quick-action-grid": Comp_QuickActionGrid,
  "audit-log-entry": Comp_AuditLogEntry,
  "split-glass-login": Comp_SplitGlassLogin,
  "registration-atelier-form": Comp_RegistrationAtelierForm,
  "forgot-password-card": Comp_ForgotPasswordCard,
  "reset-password-card": Comp_ResetPasswordCard,
  "two-factor-totp-card": Comp_TwoFactorTotpCard,
  "passkey-biometric-prompt": Comp_PasskeyBiometricPrompt,
  "social-oauth-buttons": Comp_SocialOauthButtons,
  "email-verification-state": Comp_EmailVerificationState,
  "magic-link-sent-card": Comp_MagicLinkSentCard,
  "session-lock-screen": Comp_SessionLockScreen,
  "device-trust-banner": Comp_DeviceTrustBanner,
  "role-invite-card": Comp_RoleInviteCard,
};

export const MANIFEST_LAYOUT_MAP: Record<
  string,
  React.ComponentType<{ variant?: "atelier-ivory" | "obsidian-gold" | "liquid-glass" }>
> = {
  "hero-editorial-serif": Lay_HeroEditorialSerif,
  "hero-split-atelier": Lay_HeroSplitAtelier,
  "hero-liquid-glass": Lay_HeroLiquidGlass,
  "hero-obsidian-showcase": Lay_HeroObsidianShowcase,
  "hero-video-backdrop": Lay_HeroVideoBackdrop,
  "hero-minimal-monogram": Lay_HeroMinimalMonogram,
  "hero-luxury-lookbook": Lay_HeroLuxuryLookbook,
  "hero-product-launch": Lay_HeroProductLaunch,
  "features-bento-asymmetric": Lay_FeaturesBentoAsymmetric,
  "features-three-column-hairline": Lay_FeaturesThreeColumnHairline,
  "features-editorial-numbered": Lay_FeaturesEditorialNumbered,
  "features-glass-cards": Lay_FeaturesGlassCards,
  "features-interactive-tabs": Lay_FeaturesInteractiveTabs,
  "features-comparison-matrix": Lay_FeaturesComparisonMatrix,
  "features-timeline-craft": Lay_FeaturesTimelineCraft,
  "features-icon-grid": Lay_FeaturesIconGrid,
  "pricing-glass-three-tier": Lay_PricingGlassThreeTier,
  "pricing-obsidian-gold": Lay_PricingObsidianGold,
  "pricing-annual-toggle": Lay_PricingAnnualToggle,
  "pricing-enterprise-split": Lay_PricingEnterpriseSplit,
  "pricing-minimal-cards": Lay_PricingMinimalCards,
  "pricing-usage-calculator": Lay_PricingUsageCalculator,
  "pricing-feature-table": Lay_PricingFeatureTable,
  "pricing-concierge-retainer": Lay_PricingConciergeRetainer,
  "testimonials-editorial-quote": Lay_TestimonialsEditorialQuote,
  "testimonials-three-up-cards": Lay_TestimonialsThreeUpCards,
  "testimonials-portrait-split": Lay_TestimonialsPortraitSplit,
  "testimonials-marquee-strip": Lay_TestimonialsMarqueeStrip,
  "testimonials-case-study-card": Lay_TestimonialsCaseStudyCard,
  "testimonials-press-wall": Lay_TestimonialsPressWall,
  "testimonials-rating-grid": Lay_TestimonialsRatingGrid,
  "testimonials-video-story": Lay_TestimonialsVideoStory,
  "cta-obsidian-champagne": Lay_CtaObsidianChampagne,
  "cta-liquid-glass-pill": Lay_CtaLiquidGlassPill,
  "cta-split-newsletter": Lay_CtaSplitNewsletter,
  "cta-minimal-hairline": Lay_CtaMinimalHairline,
  "cta-private-access": Lay_CtaPrivateAccess,
  "cta-concierge-booking": Lay_CtaConciergeBooking,
  "cta-app-download": Lay_CtaAppDownload,
  "cta-floating-banner": Lay_CtaFloatingBanner,
  "footer-atelier-four-col": Lay_FooterAtelierFourCol,
  "footer-minimal-single-row": Lay_FooterMinimalSingleRow,
  "footer-obsidian-newsletter": Lay_FooterObsidianNewsletter,
  "footer-editorial-index": Lay_FooterEditorialIndex,
  "footer-glass-floating": Lay_FooterGlassFloating,
  "footer-luxury-maison": Lay_FooterLuxuryMaison,
  "footer-compact-legal": Lay_FooterCompactLegal,
  "footer-multi-region": Lay_FooterMultiRegion,
  "header-floating-glass-dock": Lay_HeaderFloatingGlassDock,
  "header-editorial-masthead": Lay_HeaderEditorialMasthead,
  "header-mega-menu-services": Lay_HeaderMegaMenuServices,
  "header-minimal-monogram": Lay_HeaderMinimalMonogram,
  "header-commerce-search": Lay_HeaderCommerceSearch,
  "header-obsidian-sticky": Lay_HeaderObsidianSticky,
  "header-split-cta": Lay_HeaderSplitCta,
  "header-transparent-hero": Lay_HeaderTransparentHero,
  "gallery-bento-concentric": Lay_GalleryBentoConcentric,
  "gallery-masonry-editorial": Lay_GalleryMasonryEditorial,
  "gallery-lookbook-grid": Lay_GalleryLookbookGrid,
  "gallery-horizontal-filmstrip": Lay_GalleryHorizontalFilmstrip,
  "gallery-lightbox-showcase": Lay_GalleryLightboxShowcase,
  "gallery-architectural-plates": Lay_GalleryArchitecturalPlates,
  "gallery-watch-macro": Lay_GalleryWatchMacro,
  "gallery-before-after": Lay_GalleryBeforeAfter,
  "dashboard-obsidian-wealth": Lay_DashboardObsidianWealth,
  "dashboard-liquid-glass-ai": Lay_DashboardLiquidGlassAi,
  "dashboard-ivory-atelier": Lay_DashboardIvoryAtelier,
  "dashboard-emerald-crm": Lay_DashboardEmeraldCrm,
  "dashboard-clinical-roster": Lay_DashboardClinicalRoster,
  "dashboard-store-analytics": Lay_DashboardStoreAnalytics,
  "dashboard-team-bento": Lay_DashboardTeamBento,
  "dashboard-executive-summary": Lay_DashboardExecutiveSummary,
  "auth-split-espresso-glass": Lay_AuthSplitEspressoGlass,
  "auth-minimal-ivory": Lay_AuthMinimalIvory,
  "auth-obsidian-vault": Lay_AuthObsidianVault,
  "auth-passkey-biometric": Lay_AuthPasskeyBiometric,
  "auth-two-factor-pin": Lay_AuthTwoFactorPin,
  "auth-onboarding-stepper": Lay_AuthOnboardingStepper,
  "auth-invitation-accept": Lay_AuthInvitationAccept,
  "auth-session-timeout": Lay_AuthSessionTimeout,
  "product-luxury-flagship": Lay_ProductLuxuryFlagship,
  "product-horology-spec": Lay_ProductHorologySpec,
  "product-fashion-editorial": Lay_ProductFashionEditorial,
  "product-jewelry-loupe": Lay_ProductJewelryLoupe,
  "product-split-gallery-buy": Lay_ProductSplitGalleryBuy,
  "product-configurator-swatch": Lay_ProductConfiguratorSwatch,
  "product-limited-edition": Lay_ProductLimitedEdition,
  "product-digital-license": Lay_ProductDigitalLicense,
  "checkout-two-col-atelier": Lay_CheckoutTwoColAtelier,
  "checkout-glass-summary": Lay_CheckoutGlassSummary,
  "checkout-express-apple-pay": Lay_CheckoutExpressApplePay,
  "checkout-stepped-concierge": Lay_CheckoutSteppedConcierge,
  "checkout-order-confirmed": Lay_CheckoutOrderConfirmed,
  "checkout-subscription-upgrade": Lay_CheckoutSubscriptionUpgrade,
  "checkout-gift-wrapping": Lay_CheckoutGiftWrapping,
  "checkout-wire-escrow": Lay_CheckoutWireEscrow,
  "blog-editorial-journal": Lay_BlogEditorialJournal,
  "blog-article-reading-view": Lay_BlogArticleReadingView,
  "blog-magazine-grid": Lay_BlogMagazineGrid,
  "blog-author-dossier": Lay_BlogAuthorDossier,
  "blog-featured-essay": Lay_BlogFeaturedEssay,
  "blog-archive-index": Lay_BlogArchiveIndex,
  "blog-newsletter-issue": Lay_BlogNewsletterIssue,
  "blog-podcast-notes": Lay_BlogPodcastNotes,
  "about-maison-heritage": Lay_AboutMaisonHeritage,
  "about-design-philosophy": Lay_AboutDesignPhilosophy,
  "about-leadership-portraits": Lay_AboutLeadershipPortraits,
  "about-atelier-workshop": Lay_AboutAtelierWorkshop,
  "about-sustainability-pledge": Lay_AboutSustainabilityPledge,
  "about-timeline-milestones": Lay_AboutTimelineMilestones,
  "about-press-kit": Lay_AboutPressKit,
  "about-careers-studio": Lay_AboutCareersStudio,
  "contact-concierge-desk": Lay_ContactConciergeDesk,
  "contact-split-map-form": Lay_ContactSplitMapForm,
  "contact-private-appointment": Lay_ContactPrivateAppointment,
  "contact-press-inquiries": Lay_ContactPressInquiries,
  "contact-boutique-locator": Lay_ContactBoutiqueLocator,
  "contact-support-triage": Lay_ContactSupportTriage,
  "contact-vip-hotline": Lay_ContactVipHotline,
  "contact-minimal-card": Lay_ContactMinimalCard,
};
