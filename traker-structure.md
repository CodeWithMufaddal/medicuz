src
 ┣ app
 ┃ ┣ AppBootstrap.tsx
 ┃ ┗ AppProviders.tsx
 ┣ components
 ┃ ┗ layout
 ┃ ┃ ┗ ScreenSurface.tsx
 ┣ core
 ┃ ┣ api
 ┃ ┃ ┣ hooks
 ┃ ┃ ┃ ┣ useGetApi.ts
 ┃ ┃ ┃ ┗ useMutationApi.ts
 ┃ ┃ ┣ apiClient.ts
 ┃ ┃ ┣ apiTypes.ts
 ┃ ┃ ┣ auth.endpoints.ts
 ┃ ┃ ┣ auth.hooks.ts
 ┃ ┃ ┣ authApi.ts
 ┃ ┃ ┣ authHeaders.ts
 ┃ ┃ ┣ BackendRecoveryBridge.tsx
 ┃ ┃ ┣ index.ts
 ┃ ┃ ┣ mediaUrls.ts
 ┃ ┃ ┣ queryClient.ts
 ┃ ┃ ┗ ReactQueryRuntimeBridge.tsx
 ┃ ┣ auth
 ┃ ┃ ┣ auth.types.ts
 ┃ ┃ ┗ mobileSession.ts
 ┃ ┣ config
 ┃ ┃ ┗ env.ts
 ┃ ┣ location
 ┃ ┃ ┗ locationService.ts
 ┃ ┣ observability
 ┃ ┃ ┗ observability.ts
 ┃ ┣ performance
 ┃ ┣ socket
 ┃ ┃ ┣ queryInvalidationBridge.ts
 ┃ ┃ ┣ SocketBridge.tsx
 ┃ ┃ ┗ socketEvents.ts
 ┃ ┗ storage
 ┃ ┃ ┣ authTokenStorage.ts
 ┃ ┃ ┗ mmkv.ts
 ┣ experience
 ┃ ┣ api
 ┃ ┃ ┣ experience.endpoints.ts
 ┃ ┃ ┗ experienceApi.ts
 ┃ ┣ cache
 ┃ ┃ ┗ experienceCache.ts
 ┃ ┣ contracts
 ┃ ┣ fallback
 ┃ ┃ ┣ fallbackBootstrap.ts
 ┃ ┃ ┣ fallbackForms.ts
 ┃ ┃ ┣ fallbackOnboarding.ts
 ┃ ┃ ┗ fallbackScreens.ts
 ┃ ┣ registries
 ┃ ┣ registry
 ┃ ┃ ┣ formFieldRegistry.ts
 ┃ ┃ ┗ sectionRegistry.ts
 ┃ ┣ renderers
 ┃ ┃ ┣ sections
 ┃ ┃ ┃ ┣ BannerCarouselSection.tsx
 ┃ ┃ ┃ ┣ CategoryGridSection.tsx
 ┃ ┃ ┃ ┣ ChipFilterSection.tsx
 ┃ ┃ ┃ ┣ ConcernGridSection.tsx
 ┃ ┃ ┃ ┣ EmergencySwipeSection.tsx
 ┃ ┃ ┃ ┣ FaqListSection.tsx
 ┃ ┃ ┃ ┣ InsurancePartnerMarqueeSection.tsx
 ┃ ┃ ┃ ┣ LockedNoticeSection.tsx
 ┃ ┃ ┃ ┣ MetricStripSection.tsx
 ┃ ┃ ┃ ┣ PromoStripSection.tsx
 ┃ ┃ ┃ ┣ PromotionBannerSection.tsx
 ┃ ┃ ┃ ┣ ProviderCard.tsx
 ┃ ┃ ┃ ┣ ProviderCardRailSection.tsx
 ┃ ┃ ┃ ┣ SelectionRailSection.tsx
 ┃ ┃ ┃ ┗ TestimonialCarouselSection.tsx
 ┃ ┃ ┣ FormRenderer.tsx
 ┃ ┃ ┣ GenericSectionSkeleton.tsx
 ┃ ┃ ┣ SectionRenderer.tsx
 ┃ ┃ ┗ SectionSkeleton.tsx
 ┃ ┣ runtime
 ┃ ┃ ┣ ExperienceRouteScreen.tsx
 ┃ ┃ ┣ ExperienceScaffold.tsx
 ┃ ┃ ┣ ExperienceScreenState.tsx
 ┃ ┃ ┣ ExperienceSection.tsx
 ┃ ┃ ┣ ExperienceSectionList.tsx
 ┃ ┃ ┣ sduiActionDispatcher.ts
 ┃ ┃ ┣ sduiActionPolicy.ts
 ┃ ┃ ┣ sectionSlots.ts
 ┃ ┃ ┣ useExperienceScreenRefresh.ts
 ┃ ┃ ┗ usePrefetchSduiTargets.ts
 ┃ ┣ schemas
 ┃ ┃ ┣ experience.schemas.ts
 ┃ ┃ ┗ sectionData.schemas.ts
 ┃ ┗ types
 ┃ ┃ ┣ experience.types.ts
 ┃ ┃ ┣ form.types.ts
 ┃ ┃ ┗ screen.types.ts
 ┣ features
 ┃ ┣ auth
 ┃ ┃ ┣ components
 ┃ ┃ ┃ ┗ AuthServiceShowcase.tsx
 ┃ ┃ ┗ AuthScreen.tsx
 ┃ ┣ formFlow
 ┃ ┃ ┣ contactPickerService.ts
 ┃ ┃ ┣ formFlowApi.ts
 ┃ ┃ ┣ formFlowFallbacks.ts
 ┃ ┃ ┣ formFlowSchemas.ts
 ┃ ┃ ┣ FormFlowScreen.tsx
 ┃ ┃ ┣ formFlowTypes.ts
 ┃ ┃ ┗ InAppNotificationHost.tsx
 ┃ ┣ home
 ┃ ┃ ┣ components
 ┃ ┃ ┃ ┗ HomeHeader.tsx
 ┃ ┃ ┗ HomeScreen.tsx
 ┃ ┣ onboarding
 ┃ ┃ ┗ OnboardingScreen.tsx
 ┃ ┣ profile
 ┃ ┃ ┣ profileApi.ts
 ┃ ┃ ┣ profileCompletion.ts
 ┃ ┃ ┣ ProfileDashboardSkeleton.tsx
 ┃ ┃ ┣ ProfileFlowScreen.tsx
 ┃ ┃ ┗ ProfileScreen.tsx
 ┃ ┣ providers
 ┃ ┃ ┣ ProviderFlowScreen.tsx
 ┃ ┃ ┣ ProviderListSkeleton.tsx
 ┃ ┃ ┗ ProviderListTemplate.tsx
 ┃ ┣ search
 ┃ ┃ ┗ SearchScreen.tsx
 ┃ ┣ shell
 ┃ ┃ ┗ SimpleTabScreen.tsx
 ┃ ┗ splash
 ┃ ┃ ┗ BrandSplashScreen.tsx
 ┣ navigation
 ┃ ┣ MainTabs.tsx
 ┃ ┣ rootNavigation.ts
 ┃ ┣ RootNavigator.tsx
 ┃ ┣ routeFamilyRegistry.ts
 ┃ ┣ TabBarSkeleton.tsx
 ┃ ┣ tabIconRegistry.tsx
 ┃ ┗ tabRegistry.ts
 ┣ shared
 ┃ ┣ assets
 ┃ ┣ hooks
 ┃ ┃ ┗ useRefreshController.ts
 ┃ ┣ theme
 ┃ ┃ ┣ colors.ts
 ┃ ┃ ┣ index.ts
 ┃ ┃ ┗ typography.ts
 ┃ ┗ ui
 ┃ ┃ ┣ AppButton.tsx
 ┃ ┃ ┣ AppRefreshControl.tsx
 ┃ ┃ ┣ AppText.tsx
 ┃ ┃ ┣ FocusAwareStatusBar.tsx
 ┃ ┃ ┣ index.ts
 ┃ ┃ ┣ PaginationDots.tsx
 ┃ ┃ ┣ ProgressiveImage.tsx
 ┃ ┃ ┣ ScreenSurface.tsx
 ┃ ┃ ┗ SkeletonBox.tsx
 ┗ store
 ┃ ┣ authStore.ts
 ┃ ┣ experienceStore.ts
 ┃ ┣ inAppNotificationStore.ts
 ┃ ┗ runtimeStore.ts