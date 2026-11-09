# Graph Report - qr-menu-site  (2026-11-09)

## Corpus Check
- Large corpus: 776 files · ~196,926 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 4006 nodes · 10144 edges · 182 communities (167 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- lib
- misc
- lib/server
- lib/chef
- themes/shared
- components/menu-templates
- components/ui
- lib
- shared/dense
- lib
- free/modern-bistro
- themes/shared
- lib
- lib
- free/kahve-sokagi
- lib
- themes/shared
- themes/shared
- themes/chef
- lib
- lib/server
- lib/server
- themes/shared
- lib/chef
- lib
- lib/server
- lib
- lib
- themes/shared
- free/bigarade
- lib
- lib
- misc
- lib
- lib
- lib
- lib
- lib
- lib
- lib
- orders/[orderId]
- lib
- hooks
- free/maison-noir
- lib
- lib
- lib/server
- lib
- .github/workflows
- themes/shared
- lib
- lib
- lib
- free/kahve-sokagi
- lib/chef
- lib/chef
- lib
- lib
- lib/chef
- lib
- lib
- components/menu-templates
- lib
- hooks
- free/luxury
- lib/chef
- lib
- lib/server
- themes/shared
- misc
- .github/workflows
- scripts
- lib/server
- themes/shared
- lib
- qr/[code]
- lib
- lib
- lib/server
- lib/chef
- themes/shared
- lib
- lib
- lib
- lib
- lib/chef
- lib
- lib
- lib
- themes
- themes/shared
- lib
- lib
- lib/chef
- misc
- lib
- lib
- free/modern-bistro
- lib/chef
- lib
- lib
- lib/chef
- lib/server
- lib
- lib
- lib
- lib/seaweed
- lib
- themes/shared
- lib
- lib
- menu/geri-bildirim
- components/ui
- themes/shared
- lib
- lib/chef
- lib
- themes/shared
- scripts
- components/ui
- scripts
- lib/api
- lib/chef
- free/modern-bistro
- misc
- lib
- components/ui
- components/ui
- lib/chef
- lib/seaweed
- lib
- lib
- free/kahve-sokagi
- lib
- lib
- lib
- lib/chef
- lib/chef
- themes/chef
- .storybook
- scripts
- scripts
- lib/chef
- components/ui
- components/ui
- lib
- lib
- lib
- themes/shared
- lib
- free/modern-bistro
- free/maison-noir
- themes/chef
- lib/chef
- lib
- misc
- free/luxury
- lib
- lib
- lib/chef
- lib/chef
- components/ui
- lib
- lib/api
- lib
- lib
- lib
- lib
- lib
- components/ui
- free/luxury
- misc
- misc
- free/maison-noir
- free/modern-bistro

## God Nodes (most connected - your core abstractions)
1. `cn()` - 194 edges
2. `react` - 153 edges
3. `MenuProductApiItem` - 109 edges
4. `lucide-react` - 94 edges
5. `useMenuLocale()` - 89 edges
6. `vitest` - 75 edges
7. `useOrderingOptional()` - 74 edges
8. `next` - 68 edges
9. `useMenuPriceDisplay()` - 66 edges
10. `usePublicMenuTheme()` - 52 edges

## Surprising Connections (you probably didn't know these)
- `findCategoryNode()` --calls--> `findCategoryById()`  [EXTRACTED]
  themes/free/clever-dish-scribe/category-utils.ts → src/components/menu-templates/types.ts
- `getChildren()` --calls--> `findCategoryById()`  [EXTRACTED]
  themes/free/luxury/category-utils.ts → src/components/menu-templates/types.ts
- `findCategoryNode()` --calls--> `findCategoryById()`  [EXTRACTED]
  themes/free/maison-noir/category-utils.ts → src/components/menu-templates/types.ts
- `getChildren()` --calls--> `findCategoryById()`  [EXTRACTED]
  themes/free/tech-gourmet/category-utils.ts → src/components/menu-templates/types.ts
- `handleSubmit()` --calls--> `waiterLogin()`  [EXTRACTED]
  themes/shared/WaiterAuthDialog.tsx → src/lib/waiter-api.ts

## Import Cycles
- 2-file cycle: `themes/chef/ChefProductGallery.tsx -> themes/chef/MenuChefProductDetailPane.tsx -> themes/chef/ChefProductGallery.tsx`
- 4-file cycle: `themes/chef/ChefProductGallery.tsx -> themes/chef/MenuChefProductDetailPane.tsx -> themes/chef/MenuChefCrossSellStrip.tsx -> themes/chef/MenuChefProductCardCompact.tsx -> themes/chef/ChefProductGallery.tsx`

## Communities (182 total, 15 thin omitted)

### Community 0 - "lib"
Cohesion: 0.01
Nodes (82): AccountingEntryApiItem, AccountingEntryCreateBody, AccountingEntryDetailApiResponse, AccountingEntryDetailLineItem, AccountingEntryPageApiResponse, AccountingEntryType, AccountingSourceType, AccountingSummaryTotals (+74 more)

### Community 1 - "misc"
Cohesion: 0.03
Nodes (91): dependencies, axios@^1.13.6, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.1.0, @dnd-kit/core@^6.3.1, @dnd-kit/sortable@^10.0.0, @dnd-kit/utilities@^3.2.2 (+83 more)

### Community 2 - "lib/server"
Cohesion: 0.06
Nodes (66): authUrl(), PrinterDashboard, PrinterJob, PrinterStationView, DEFAULT_PRINTER_SETTINGS, MarketplacePrintSource, PrinterConnectionType, PrinterSettings (+58 more)

### Community 3 - "lib/chef"
Cohesion: 0.05
Nodes (60): framer-motion, buildChefConversationTranscript(), buildChefPersonalizationContext(), ChefMealPeriod, ChefMenuLocale, ChefPersonalizationContext, chefPersonalizationPrefix(), inferMealPeriod() (+52 more)

### Community 4 - "themes/shared"
Cohesion: 0.06
Nodes (53): useMenuNav(), MenuProfileApiItem, CleverDishScribeFooter(), CleverDishScribeFooterProps, CleverDishScribeNavbar(), CleverDishScribeNavbarProps, CleverDishScribeShell(), CleverDishScribeShellProps (+45 more)

### Community 5 - "components/menu-templates"
Cohesion: 0.12
Nodes (44): categoryQueryIds(), flattenTaxonomyNav(), MenuTemplateProps, resolveMenuCategory(), resolveMenuNavCategories(), resolveProductNavCategory(), taxonomyAsNavTree(), trackIdForNavNode() (+36 more)

### Community 6 - "components/ui"
Cohesion: 0.06
Nodes (47): UBER_EATS_GREEN, UberEatsWordmarkSvg(), UberEatsWordmarkSvgProps, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList (+39 more)

### Community 7 - "lib"
Cohesion: 0.05
Nodes (61): KitchenRevertTarget, OrderCancelRequest, waiterHttpStep(), KitchenCourierOption, asFlowCourierTicket(), currentStaffApp(), isCourierRole(), isKitchenRole() (+53 more)

### Community 8 - "shared/dense"
Cohesion: 0.07
Nodes (47): CartLinePrice(), MenuChefChatCartPanel(), CleverDishScribeCartBar(), filterProductsForCategory(), AddButton(), CategoryViewProps, CleverDishScribeCategoryView(), CompactProductCard() (+39 more)

### Community 9 - "lib"
Cohesion: 0.07
Nodes (59): bumpKitchenProgress(), emptyKitchenTableProgress(), formatKitchenElapsed(), groupKitchenOrders(), HANDED_STATUSES, isHandedOff(), isKitchenTicketDelayed(), isPickupDelivery() (+51 more)

### Community 10 - "free/modern-bistro"
Cohesion: 0.09
Nodes (46): lucide-react, filterProductsByNavNode(), TaxonomyNavNode, MenuProductApiItem, foldIconKey(), ICON_RULES, menuCategoryIcon(), countModernBistroCategoryProducts() (+38 more)

### Community 11 - "themes/shared"
Cohesion: 0.06
Nodes (40): DigitalMenuIcon(), FeedbackForm(), FeedbackFormProps, MenuLandingAction, MenuLandingPanel, MenuLocaleCode, MenuProductNavigatorContext, MenuProductNavigatorValue (+32 more)

### Community 12 - "lib"
Cohesion: 0.06
Nodes (54): CANONICAL_RANK, canWaiterCollectPayment(), clearOrderFlowMemory(), COURIER_ACTIONS, courierOrderActions(), courierRelease(), deliverWithoutCourier(), FLOW_STATUS_SET (+46 more)

### Community 13 - "lib"
Cohesion: 0.08
Nodes (50): allocateTableNumber(), clampLayoutPercent(), clampTableCenter(), DEFAULT_LAYOUT_SHAPE, DEFAULT_TABLE_CAPACITY, FloorBox, floorBoxesIntersect(), floorLayoutStorageKey() (+42 more)

### Community 14 - "free/kahve-sokagi"
Cohesion: 0.10
Nodes (36): PublicMenuCampaign, KahveBottomNav(), KahveBottomNavProps, NavItem(), KahveCartTray(), KahveCartTrayProps, KAHVE_ALL_TAB, KAHVE_FEATURED_TAB (+28 more)

### Community 15 - "lib"
Cohesion: 0.10
Nodes (43): applyKitchenOrderFlow(), applyOrderFlow(), addWaiterBillItems(), closeWaiterBill(), confirmWaiterOrder(), createMenuWaiter(), createWaiterOrder(), deleteMenuWaiter() (+35 more)

### Community 16 - "themes/shared"
Cohesion: 0.11
Nodes (31): Tx(), findCategoryById(), flattenNavCategories(), PublicMenuCategoryStat, categoryStatsFromCatalog(), productInCategory(), usePublicMenuCategoryStat(), usePublicMenuCategoryStats() (+23 more)

### Community 17 - "themes/shared"
Cohesion: 0.09
Nodes (32): MenuNavCategory, ART, WaffleArt(), waffleArtKind(), buildSections(), CartTotal(), categoryNote(), MenuSection (+24 more)

### Community 18 - "themes/chef"
Cohesion: 0.13
Nodes (28): react, getPublicProductRequest(), chefCrossSellMaxItems(), isChefCardQuickAddEnabled(), isChefCrossSellEnabled(), useChefChatAnalyticsOptional(), ChefChatCatalogContext, useChefChatCatalogProducts() (+20 more)

### Community 19 - "lib"
Cohesion: 0.08
Nodes (33): ACCESS_TOKEN_EXPIRY_MS, ACCESS_TOKEN_EXPIRY_SECONDS, AI_SERVICE_API_KEY, AI_SERVICE_BASE_URL, loadConfig(), AUTH_BASE_URL, AUTH_ROUTES, AuthRoute (+25 more)

### Community 20 - "lib/server"
Cohesion: 0.10
Nodes (25): axios, LoginBody, POST(), POST(), POST(), POST(), RegisterBody, bodySchema (+17 more)

### Community 21 - "lib/server"
Cohesion: 0.13
Nodes (30): LoginBody, POST(), POST(), GET(), POST(), baseOptions, clearStaffAuthCookies(), clearWaiterAuthCookies() (+22 more)

### Community 22 - "themes/shared"
Cohesion: 0.13
Nodes (28): MenuThemePreviewBody(), MenuThemePreviewDialog(), MenuThemePreviewDialogProps, MENU_THEME_PREVIEW_CATEGORIES, MENU_THEME_PREVIEW_MENU, MENU_THEME_PREVIEW_PRODUCTS, DateTimePicker(), DateTimePickerProps (+20 more)

### Community 23 - "lib/chef"
Cohesion: 0.11
Nodes (25): ChefProductCardSource, MenuProductOptionGroupApiItem, alignChefRecommendationsWithUserQuery(), ChefProductItem, ChefProductIdSource, ChefProductCategoryGroup, groupChefProductsByCategory(), fetchPublicProductById() (+17 more)

### Community 24 - "lib"
Cohesion: 0.09
Nodes (32): AccessProfile, AuthProvider, AuthUser, decodeBase64Url(), getAccessProfileFromToken(), getExpFromAccessToken(), getUserFromAccessToken(), hasScope() (+24 more)

### Community 25 - "lib/server"
Cohesion: 0.09
Nodes (27): GET(), APP_URL, firstHeaderValue(), getAppOrigin(), isUsableHost(), UNUSABLE_HOSTNAMES, baseOptions, cookieOptions (+19 more)

### Community 26 - "lib"
Cohesion: 0.08
Nodes (25): InstallmentOptionApiItem, InstallmentScheduleApiItem, PurchaseSummaryApiItem, abandonPendingPaymentAttempt(), cancelPurchase(), cancelPurchaseAtPeriodEnd(), cancelPurchaseWithRefund(), clearPendingPurchaseId() (+17 more)

### Community 27 - "lib"
Cohesion: 0.08
Nodes (25): buildChannelComparisonHtml(), escapePdf(), findLatestSmartReportForScope(), isSmartReportCompleted(), isSmartReportFailed(), isSmartReportPending(), isSmartReportQuotaExhausted(), matchesSmartReportScope() (+17 more)

### Community 28 - "themes/shared"
Cohesion: 0.07
Nodes (32): PETITE_CATEGORY_MARKS, PETITE_HERO_IMAGE, PETITE_PANEL_BG, PETITE_STYLES, RUBRIC_CATEGORY_MARKS, RUBRIC_HERO_IMAGE, RUBRIC_PANEL_BG, RUBRIC_STYLES (+24 more)

### Community 29 - "free/bigarade"
Cohesion: 0.09
Nodes (26): LEGACY_MENU_TEMPLATE_PUBLIC_PREFIX, themePublicAssetUrl(), BIGARADE_CATEGORY_MARKS, BIGARADE_HERO_IMAGE, BIGARADE_PANEL_BG, BIGARADE_STYLES, CLEVER_DISH_SCRIBE_CATEGORY_MARKS, CLEVER_DISH_SCRIBE_HERO_IMAGE (+18 more)

### Community 30 - "lib"
Cohesion: 0.11
Nodes (29): bodySchema, CacheEntry, cacheKey(), POST(), readCache(), translateChunk(), translationCache, writeCache() (+21 more)

### Community 31 - "lib"
Cohesion: 0.09
Nodes (31): cancelMerchantOrder(), CartItemRequest, createMenuArea(), createMenuTable(), deleteMenuArea(), deleteMenuTable(), getMerchantOrder(), kitchenSourceQuery() (+23 more)

### Community 32 - "misc"
Cohesion: 0.06
Nodes (31): eslintConfig, devDependencies, autoprefixer@^10.4.27, cross-env@^10.1.0, eslint@^9, eslint-config-next@16.1.6, eslint-plugin-storybook@^10.6.0, postcss@^8.5.8 (+23 more)

### Community 33 - "lib"
Cohesion: 0.09
Nodes (29): kitchenTicketFlowIndex(), kitchenTicketFlowSteps(), ORDER_FLOW_STATUS_LABEL, orderFlowStepIndex(), orderFlowSteps(), Merchant, StoreCourierVehicleType, StoreWeekday (+21 more)

### Community 34 - "lib"
Cohesion: 0.11
Nodes (26): buildPackageComparisonRows(), CATALOG_HIDDEN_PACKAGE_CODES, collectCatalogFeatures(), ComparisonRow, diffPackages(), featureSet(), filterCatalogPackages(), findPackageItem() (+18 more)

### Community 35 - "lib"
Cohesion: 0.07
Nodes (30): createIngredient(), getRecipe(), ingredientPageSchema, IngredientPayload, ingredientSchema, IngredientUpdatePayload, listIngredients(), listMovements() (+22 more)

### Community 36 - "lib"
Cohesion: 0.07
Nodes (20): ORDER_FLOW_ACTION_STATUS, OrderFlowAction, OrderFlowStatus, stampOrderFlow(), storeHttpStepsFor(), advanceStoreOrder(), FLOW_ACTIONS, getStoreOrder() (+12 more)

### Community 37 - "lib"
Cohesion: 0.18
Nodes (28): orderCancelReasonText(), serverReachedStatus(), isPhoneCustomerName(), markPhoneCustomerName(), PHONE_ORDER_MARK, stripPhoneCustomerName(), advanceStoreKitchenOrder(), asKitchenTicket() (+20 more)

### Community 38 - "lib"
Cohesion: 0.15
Nodes (21): GET(), GET(), GET(), GET(), GET(), GET(), GET(), RouteContext (+13 more)

### Community 39 - "lib"
Cohesion: 0.10
Nodes (12): api, ApiError, getApiErrorCode(), getPublicMenuRequest(), getPublicProductRecommendationsRequest(), deleteCampaign(), SmartSummaryProductInput, SmartSummaryRequestBody (+4 more)

### Community 40 - "orders/[orderId]"
Cohesion: 0.13
Nodes (16): POST(), POST(), POST(), GET(), PATCH(), GET(), GET(), GET() (+8 more)

### Community 41 - "lib"
Cohesion: 0.09
Nodes (26): createMarketplaceIntegrationApi(), CreateMarketplaceProductPayload, MarketplaceConnection, MarketplaceConnectionStatus, MarketplaceIntegrationApi, MarketplaceModifierGroupPayload, MarketplaceModifierOptionPayload, MarketplaceOrder (+18 more)

### Community 42 - "hooks"
Cohesion: 0.13
Nodes (25): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle, toastVariants (+17 more)

### Community 43 - "free/maison-noir"
Cohesion: 0.14
Nodes (20): DocumentLocale(), countMaisonCategoryProducts(), countMaisonSubcategoryProducts(), filterMaisonCategoryProducts(), filterProductsForCategory(), findCategoryNode(), listAvailableProducts(), MAISON_CATEGORY_PRODUCT_PAGE_SIZE (+12 more)

### Community 44 - "lib"
Cohesion: 0.16
Nodes (22): changeCustomerPassword(), CustomerAuthError, CustomerAuthResult, customerGoogleStartUrl(), customerLogin(), customerLogout(), customerMe(), CustomerProfile (+14 more)

### Community 45 - "lib"
Cohesion: 0.12
Nodes (24): PlanPackageApiItem, ProductBillingType, CartModuleLine, cartPricing(), clampQuantity(), clearCart(), EMPTY_CART, formatCartMoney() (+16 more)

### Community 46 - "lib/server"
Cohesion: 0.14
Nodes (23): buildUpstreamAuthHeaders(), COOKIE_MAX_AGE_SECONDS, applyPersonalDemoTrialCookie(), clearDemoOnboardingCookies(), CookieReader, DEMO_SETUP_DONE_COOKIE, DEMO_TRIAL_ACCOUNT_COOKIE, demoCookieOptions (+15 more)

### Community 47 - "lib"
Cohesion: 0.12
Nodes (23): StoreOrderAction, StoreOrderSummary, COLUMN_STATUS_SET, countOpenStoreOrders(), DEFAULT_STORE_SLA_MINUTES, emptyStoreKanbanGroups(), groupStoreKanbanOrders(), isStoreKanbanDelayed() (+15 more)

### Community 48 - ".github/workflows"
Cohesion: 0.07
Nodes (26): permissions, runs-on, steps, COOLIFY_TOKEN, jobs, build-and-deploy-staging, name, on (+18 more)

### Community 49 - "themes/shared"
Cohesion: 0.15
Nodes (23): GoogleTranslateProvider(), MenuTemplateRenderer(), MenuDisplayCurrency, FALLBACK_DEFAULTS, MENU_GUEST_PROFILES, MenuGuestContext, MenuGuestDefaults, MenuGuestProfile (+15 more)

### Community 50 - "lib"
Cohesion: 0.15
Nodes (22): useGoogleTranslateOptional(), MainCategoryApiItem, uniqueTexts(), addText(), collectMenuContentTexts(), collectMenuProfileTexts(), localizeCategories(), localizedOptional() (+14 more)

### Community 51 - "lib"
Cohesion: 0.17
Nodes (19): ChefCartOpenSource, ChefChatAnalytics, ChefRecommendationRequestMode, useChefChatAnalytics(), MenuVisitAnalytics, useMenuVisitAnalytics(), crossSellAbVariant(), detectMenuDeviceType() (+11 more)

### Community 52 - "lib"
Cohesion: 0.13
Nodes (24): COURIER_COLUMNS, COURIER_FLOW_STEP_LABEL, COURIER_KANBAN_COLUMN_TITLE, COURIER_KANBAN_SLA_MINUTES, courierCanAct(), courierColumnFor(), CourierColumnId, courierElapsedMinutes() (+16 more)

### Community 53 - "free/kahve-sokagi"
Cohesion: 0.13
Nodes (20): formatMenuUpdatedAt(), KahveBrandHero(), KahveBrandHeroProps, FooterProps, enrichKahveSokagiMenuProfile(), KAHVE_SOKAGI_DEFAULT_GOOGLE_REVIEWS_URL, resolveKahveSokagiGoogleReviewsUrl(), KAHVE_SOKAGI_CATEGORY_MARKS (+12 more)

### Community 54 - "lib/chef"
Cohesion: 0.12
Nodes (18): path, report, suite, text, findAnchorProductInUserQuery(), resolveChefPairingRecommendations(), sanitizeChefAgentReply(), agentItemsFromIds() (+10 more)

### Community 55 - "lib/chef"
Cohesion: 0.13
Nodes (18): bodySchema, buildReply(), fetchPublicProducts(), POST(), ProductPageResponse, isUpsellBadgeId(), upsellBadgeId(), isChefBadgeHybridAgentEnabled() (+10 more)

### Community 56 - "lib"
Cohesion: 0.13
Nodes (22): areOptionSelectionsValid(), formatOptionGroupHeading(), KIND_BY_VALUE, MenuProductOptionApiItem, MenuProductOptionGroupApiItem, MenuProductOptionGroupKind, MenuProductOptionUnit, normalizeOptionKind() (+14 more)

### Community 57 - "lib"
Cohesion: 0.17
Nodes (22): scrollOrPush(), usePublicMenuNavigation(), buildPublicMenuCatalogPath(), catalogSearchParams(), firstQueryValue(), legacyCategoryQueryPath(), menuUrl(), MenuUrlQuery (+14 more)

### Community 58 - "lib/chef"
Cohesion: 0.15
Nodes (17): catalogText(), ChefCatalogMatchKind, ChefCatalogSearchResult, meaningfulTokens(), QUERY_NOISE, searchChefCatalogByUserQuery(), wantsFullList(), inferChefCourseRoleFromUserQuery() (+9 more)

### Community 59 - "lib"
Cohesion: 0.08
Nodes (10): UberEatsConnection, UberEatsConnectionStatus, UberEatsModifierGroupPayload, UberEatsModifierOptionPayload, UberEatsOrder, UberEatsOrderItem, UberEatsOrderPage, UberEatsProductPage (+2 more)

### Community 60 - "lib"
Cohesion: 0.17
Nodes (20): dynamic, PublicMenuEntryPage(), dynamic, PublicMenuHubPage(), MenuUnavailableView(), isTarikWafflePreview(), isVenscoffeeMenu(), PETEK_WAFFLE_THEME_ID (+12 more)

### Community 61 - "components/menu-templates"
Cohesion: 0.16
Nodes (20): EMPTY_DICT, MenuShell(), MenuTemplateBody(), MenuThemeLayout(), MenuThemeManager(), MenuThemeManagerProps, MenuTemplateRendererProps, useMenuProductSession() (+12 more)

### Community 62 - "lib"
Cohesion: 0.13
Nodes (22): caretFromDigitCount(), countDigitsLeft(), formatMoneyDisplay(), MoneyInput(), MoneyInputProps, parseMoneyInput(), CreateUberEatsProductPayload, UberEatsProduct (+14 more)

### Community 63 - "hooks"
Cohesion: 0.10
Nodes (18): next-themes@^0.4.6, sonner@^2.0.7, @tanstack/react-query@^5.90.21, next-themes, sonner, @tanstack/react-query, geistMono, geistSans (+10 more)

### Community 64 - "free/luxury"
Cohesion: 0.14
Nodes (17): collectCategoryIds(), categoryEmojiFor(), countProductsForCategory(), filterProductsForCategory(), getBreadcrumbs(), walk(), getChildren(), CategoryViewProps (+9 more)

### Community 65 - "lib/chef"
Cohesion: 0.17
Nodes (19): asNumber(), availableProducts(), buildChefMenuSuggestions(), BuildChefMenuSuggestionsOptions, buildOneSuggestion(), classifyMenuProductRole(), comparePick(), expandPairingCandidates() (+11 more)

### Community 66 - "lib"
Cohesion: 0.12
Nodes (19): BillingAddress, BillingAddressForm, billingAddressSchema, BillingAddressType, BillingPeriod, BinInstallmentOption, buildBillingAddressPayload(), CardForm (+11 more)

### Community 67 - "lib/server"
Cohesion: 0.13
Nodes (20): CatalogProductApiItem, PlanPackageItemApi, PlanPackageModuleApi, PRODUCT_SERVICE_AUTH_HEADER, PRODUCT_SERVICE_AUTH_TOKEN, PRODUCT_SERVICE_BASE_URL, authHeaders(), availableModulesForPackage() (+12 more)

### Community 68 - "themes/shared"
Cohesion: 0.14
Nodes (18): CampaignPreviewLine, CampaignPreviewResponse, ClaimInfoResponse, CustomerCampaignReward, fetchCustomerRewards(), previewCampaignCart(), StampCardProgress, CampaignCartPreview() (+10 more)

### Community 69 - "misc"
Cohesion: 0.09
Nodes (22): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+14 more)

### Community 70 - ".github/workflows"
Cohesion: 0.09
Nodes (21): permissions, runs-on, steps, jobs, build-and-push, name, on, workflow_dispatch (+13 more)

### Community 71 - "scripts"
Cohesion: 0.13
Nodes (11): root, root, walk(), root, tierByCode, walk(), root, walk() (+3 more)

### Community 72 - "lib/server"
Cohesion: 0.13
Nodes (12): GET(), GET(), GET(), TWO_FACTOR_PENDING_COOKIE_MAX_AGE_SECONDS, baseOptions, clearAuthCookies(), clearLegacyAlgoryAuthCookies(), cookieOptions (+4 more)

### Community 73 - "themes/shared"
Cohesion: 0.18
Nodes (16): createPublicReservationRequest(), MenuReservationCreateBody, googleMapsEmbedUrl(), googleMapsSearchUrl(), googlePlaceQuery(), ContactPanel(), ContactPanelProps, GoogleReviewsPanel() (+8 more)

### Community 74 - "lib"
Cohesion: 0.15
Nodes (15): dynamic, LegacyPublicMenuFeedbackPage(), dynamic, LegacyPublicMenuContactPage(), dynamic, LegacyPublicMenuEntryPage(), dynamic, LegacyPublicMenuReservationPage() (+7 more)

### Community 75 - "qr/[code]"
Cohesion: 0.18
Nodes (16): dynamic, GET(), CopyButton(), ActionLink(), dynamic, isWebUrl(), metadata, PublicQrPage() (+8 more)

### Community 76 - "lib"
Cohesion: 0.14
Nodes (19): activateCampaign(), CampaignItem, CampaignStatus, CampaignTemplate, CampaignWinner, CampaignWinnerPage, createCampaign(), CreateCampaignPayload (+11 more)

### Community 77 - "lib"
Cohesion: 0.20
Nodes (18): readKitchenOrderList(), writeOrderFlowStatus(), StoreOrderDetail, advanceStoreCourierOrder(), asCourierTicket(), asCourierTickets(), CourierTicketItem, fetchStore() (+10 more)

### Community 78 - "lib/server"
Cohesion: 0.17
Nodes (11): nextConfig, next, POST(), RouteParams, POST(), clientContextHeaders(), singleIp(), TRUSTED_PROXY_IP_HEADERS (+3 more)

### Community 79 - "lib/chef"
Cohesion: 0.19
Nodes (16): asPrice(), awaitMenuProductSession(), capProducts(), chooseMenuCatalog(), clip(), collectMenuProducts(), ensureMenuProductSession(), imageUrlOf() (+8 more)

### Community 80 - "themes/shared"
Cohesion: 0.20
Nodes (15): SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle, sheetVariants (+7 more)

### Community 81 - "lib"
Cohesion: 0.22
Nodes (15): aggregatePackageUsage(), findPackageForPurchase(), hasActivePackageProduct(), hasActiveProductAccess(), hasExpiredProductAccess(), isActivePaidPurchase(), isDateUsableEntitlement(), isDateUsablePurchase() (+7 more)

### Community 82 - "lib"
Cohesion: 0.18
Nodes (16): BillOrder, ClosedBillForServe, isTableBillOrder(), ordersToDeliverOnBillClose(), ordersToMarkPaidOnBillClose(), ordersToRestoreOnPaymentReverse(), payableTableStatus(), readyOrdersToAutoServe() (+8 more)

### Community 83 - "lib"
Cohesion: 0.15
Nodes (16): anyBranchHasCourier(), anyBranchHasKitchen(), branchAllowsFirstMenu(), BranchMenuQuota, BranchQuota, branchRows(), canCreateMenuOnBranch(), formatBranchCreateQuota() (+8 more)

### Community 84 - "lib"
Cohesion: 0.16
Nodes (16): fetchPublicStore(), PublicStoreFetchResult, StoreDeliveryType, StoreOrderStatus, StorePaymentMethod, StoreWorkingHour, parseStoreHandle(), publicStoreDeliveryTypes() (+8 more)

### Community 85 - "lib/chef"
Cohesion: 0.24
Nodes (11): POST(), POST(), callChefAgentChat(), ChefSearchRequestBody, chefSearchRequestBodySchema, menuProductBodySchema, ChefRecommendationIntent, inferRecommendationIntent() (+3 more)

### Community 86 - "lib"
Cohesion: 0.18
Nodes (15): firstStringFromErrorMap(), getJsonErrorText(), isLikelyWrongTotpBackendText(), TOTP_WRONG_USER_MESSAGE, setStoredUser(), AuthResponse, authService, client() (+7 more)

### Community 87 - "lib"
Cohesion: 0.12
Nodes (7): BranchListResponse, BranchMenuSummary, BranchWritePayload, formatBranchCode(), formatBranchCodeLabel(), formatBranchListLabel(), PurchasedBranchUsage

### Community 88 - "lib"
Cohesion: 0.21
Nodes (16): canCreateMenu(), EntitlementUsageFields, formatEntitlementRemaining(), formatEntitlementUsageSummary(), formatEntitlementUsed(), formatMenuQuotaLabel(), formatPackageEntitlementName(), formatPackageEntitlementUsageSummary() (+8 more)

### Community 89 - "themes"
Cohesion: 0.15
Nodes (12): enrichMenuThemeFromApi(), MenuThemeApiItem, MenuThemePreviewMeta, sortActiveMenuThemes(), sortActiveMenuThemesEnriched(), CATALOG_BY_CODE, CATALOG_BY_ID, getMenuThemeCatalogEntryByCode() (+4 more)

### Community 90 - "themes/shared"
Cohesion: 0.21
Nodes (17): getCart(), openTableSession(), putCart(), sessionHeaders(), submitOrder(), cartLineKey(), productHasOptions(), selectedOptionIdsFromSnapshot() (+9 more)

### Community 91 - "lib"
Cohesion: 0.17
Nodes (9): vitest, AccessProfile, menuApiPath(), isPaytrCheckout(), paytrCheckoutHtml(), assetPrefix(), THEME_PACK_VERSION, themeAssetUrl() (+1 more)

### Community 92 - "lib"
Cohesion: 0.19
Nodes (12): FeatureHint(), FeatureHintByProduct(), FeatureHintProps, ProductCode, featureTooltip(), CatalogProductCode, FeatureHintContent, getProductHint() (+4 more)

### Community 93 - "lib/chef"
Cohesion: 0.27
Nodes (12): buildCartCoachMessage(), buildUpsellBadges(), cartCourseRoles(), MenuCourseRole, missingCourseRoles(), expandPairingCandidates(), pickCrossSellProducts(), pickForRole() (+4 more)

### Community 94 - "misc"
Cohesion: 0.12
Nodes (16): scripts, build, build:start:local, build-storybook, design, dev, lint, seaweed:upload-product (+8 more)

### Community 95 - "lib"
Cohesion: 0.22
Nodes (12): ExchangeRateApiPayload, convertAmount(), DISPLAY_CURRENCY_SET, EXCHANGE_RATE_BASE, ExchangeRatesResponse, formatDisplayPrice(), isMenuDisplayCurrency(), MENU_DISPLAY_CURRENCIES (+4 more)

### Community 96 - "lib"
Cohesion: 0.22
Nodes (13): dynamic, GET(), dynamic, GET(), buildHealthReport(), HealthCheckResult, healthHttpStatus(), HealthReport (+5 more)

### Community 97 - "free/modern-bistro"
Cohesion: 0.19
Nodes (13): MenuAllergenApiItem, ModernBistroProductAllergenCard(), ModernBistroProductAllergenCardProps, resolveAllergenIcon(), ModernBistroProductDetailView(), ProductDetailViewProps, buildRows(), ModernBistroProductNutritionCard() (+5 more)

### Community 98 - "lib/chef"
Cohesion: 0.22
Nodes (12): DEFAULT_CHEF_AVATAR_SRC, DEFAULT_CHEF_DISPLAY_NAME, resolveChefAvatarSrc(), resolveChefDisplayName(), KahveChefAskButton(), KahveChefAskButtonProps, MaisonNoirChefNavButton(), MaisonNoirChefNavButtonProps (+4 more)

### Community 99 - "lib"
Cohesion: 0.12
Nodes (5): IntegrationJobAccepted, IntegrationPendingProduct, IntegrationPendingProductPage, PublishTarget, UpdatePendingProductPayload

### Community 100 - "lib"
Cohesion: 0.18
Nodes (11): createQrRequest(), getMenuByQrIdRequest(), MENU_APP_ORIGIN, buildMenuCreateDetails(), MenuCreateOptions, MenuCreateProduct, MenuCreateProfile, menuHref() (+3 more)

### Community 101 - "lib/chef"
Cohesion: 0.26
Nodes (11): getPublicMenuProductsRequest(), MenuProductPageApiResponse, AgentCatalogProduct, asNumber(), mapMenuProductToAgentCatalog(), fetchPublicMenuCatalogForChef(), fetchPublicMenuProducts(), defaultFetchPage() (+3 more)

### Community 102 - "lib/server"
Cohesion: 0.25
Nodes (13): ChefChatSettings, ChefQuickOption, ChefQuickOptionTarget, createEmptyChefChatSettings(), DEFAULT_CHEF_WELCOME_MESSAGE, ChefChatSettingsStoreFile, emptyStore(), getChefChatSettings() (+5 more)

### Community 103 - "lib"
Cohesion: 0.16
Nodes (10): COMPANY, absoluteUrl(), buildMetadata(), BuildMetadataOptions, DEFAULT_DESCRIPTION, DEFAULT_KEYWORDS, DEFAULT_TITLE, organizationJsonLd() (+2 more)

### Community 104 - "lib"
Cohesion: 0.16
Nodes (7): formatPackageDate(), formatRefundAmountLabel(), formatRefundEligibleUntilLabel(), REFUND_BANK_ETA_COPY, RefundStatusValue, resolveRefundDisplayAmount(), toAmountNumber()

### Community 105 - "lib"
Cohesion: 0.17
Nodes (12): cancelPlanChange(), listMyPlanChanges(), PlanChangeDirection, PlanChangeItem, PlanChangeOption, PlanChangePackageSummary, PlanChangePreview, PlanChangeStatus (+4 more)

### Community 106 - "lib/seaweed"
Cohesion: 0.25
Nodes (11): menuThemePackObjectKey(), buildMenuThemeStorageUrl(), listRegisteredMenuThemeAssets(), localThemePublicAssetUrl(), MenuThemeAssetDescriptor, readMenuAssetPrefix(), resolveMenuThemeMediaUrl(), MenuThemeCode (+3 more)

### Community 107 - "lib"
Cohesion: 0.22
Nodes (14): cartSubtotal(), EMPTY_LINES, lineTotal(), optionSignature(), parseCart(), readCart(), snapshotCache, storageKey() (+6 more)

### Community 108 - "themes/shared"
Cohesion: 0.27
Nodes (12): useChefPriorOrderProductIds(), getCustomerOrder(), getCustomerOrders(), MenuPriceText(), formatWhen(), OrderHistoryDetail(), OrderHistoryListItem(), OrderHistoryPanel() (+4 more)

### Community 109 - "lib"
Cohesion: 0.14
Nodes (5): PrintAgentDevice, PrintAgentSettings, PrintApiKeyCredentials, PrintFailedJob, PrintPairingCode

### Community 110 - "lib"
Cohesion: 0.31
Nodes (8): GET(), RouteContext, GET(), RouteContext, contentTypeForThemeFile(), MIME_BY_EXT, readThemePublicFile(), resolveThemePublicFilePaths()

### Community 111 - "menu/geri-bildirim"
Cohesion: 0.21
Nodes (9): dynamic, PublicMenuFeedbackPage(), dynamic, PublicMenuContactPage(), dynamic, PublicMenuReservationPage(), dynamic, PublicMenuReviewsPage() (+1 more)

### Community 112 - "components/ui"
Cohesion: 0.21
Nodes (11): AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay, AlertDialogTitle (+3 more)

### Community 113 - "themes/shared"
Cohesion: 0.32
Nodes (11): NutritionFacts, NutritionNutrientEntry, MenuNutritionFacts(), MenuNutritionFactsProps, buildNutritionLabelRows(), formatAmount(), formatEntry(), getNutritionBasisLabel() (+3 more)

### Community 114 - "lib"
Cohesion: 0.22
Nodes (9): PurchaseApiItem, UserEntitlementApiItem, dismissTrialReminder(), getTrialReminderDismissKey(), getTrialReminderInfo(), isTrialReminderDismissed(), shouldAutoOpenTrialReminder(), TRIAL_REMINDER_AUTO_OPEN_DAYS (+1 more)

### Community 115 - "lib/chef"
Cohesion: 0.26
Nodes (9): ChefAgentChatResponse, asPositiveInt(), extractChefProductIds(), idsFromResolvedMap(), pushId(), ProcessChefSearchInput, ProcessChefSearchResult, resolveSuggestedProducts() (+1 more)

### Community 116 - "lib"
Cohesion: 0.29
Nodes (11): BRANCH_COUNT_OPTIONS, BranchCountBand, demoSetupBranchKey(), demoSetupDoneKey(), demoSetupStaffKey(), isDemoSetupDone(), markDemoSetupDone(), readDemoSetupBranchBand() (+3 more)

### Community 117 - "themes/shared"
Cohesion: 0.23
Nodes (11): buildSearchParamsForView(), parsePositiveInt(), parsePublicMenuViewFromSearchParams(), PRESERVED_PARAMS, PublicMenuViewNavigation, readCategoryQuery(), searchParamsEqual(), UrlSyncMode (+3 more)

### Community 118 - "scripts"
Cohesion: 0.29
Nodes (6): applications(), blob(), fail(), main(), pick(), request()

### Community 119 - "components/ui"
Cohesion: 0.21
Nodes (9): class-variance-authority@^0.7.1, class-variance-authority, Badge(), BadgeProps, badgeVariants, Label, labelVariants, Toggle (+1 more)

### Community 120 - "scripts"
Cohesion: 0.17
Nodes (8): modernCss, modernSrc, publicOut, REPLACEMENTS, root, serviceOut, templatesDir, THEMES

### Community 121 - "lib/api"
Cohesion: 0.17
Nodes (11): CreateQrRequestBody, CreateQrResponse, QrListScope, QrRequestDetails, QrResponse, UpdateQrActiveRequestBody, UpdateQrActiveResponse, UpdateQrNameRequestBody (+3 more)

### Community 122 - "lib/chef"
Cohesion: 0.20
Nodes (10): ChefAgentChatRequest, ChefSuggestedProductGroup, ChefAgentChatResponseParsed, chefAgentChatResponseSchema, ChefAgentUpstreamRequest, chefAgentUpstreamRequestSchema, parseChefAgentChatResponse(), productIdsSchema (+2 more)

### Community 123 - "free/modern-bistro"
Cohesion: 0.33
Nodes (8): resolveMenuHeroImage(), resolveMenuLogoUrl(), ModernBistroBrandAvatar(), ModernBistroBrandAvatarProps, mapsHref(), ModernBistroHeroBanner(), ModernBistroHeroBannerProps, whatsAppHref()

### Community 124 - "misc"
Cohesion: 0.18
Nodes (10): context, dockerfile, platforms, services, web, build, env_file, platform (+2 more)

### Community 125 - "lib"
Cohesion: 0.29
Nodes (9): html2canvas@^1.4.1, jspdf@^4.2.1, html2canvas, jspdf, downloadSmartReportPdf(), escapeHtml(), markdownToHtml(), markdownToHtmlForTest() (+1 more)

### Community 126 - "components/ui"
Cohesion: 0.27
Nodes (10): ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent, getPayloadConfigFromPayload() (+2 more)

### Community 127 - "components/ui"
Cohesion: 0.20
Nodes (10): Command, CommandDialog(), CommandDialogProps, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList (+2 more)

### Community 128 - "lib/chef"
Cohesion: 0.31
Nodes (10): SessionMenuProduct, longerCatalog(), memory, MENU_PRODUCT_SESSION_LIMIT, parseStored(), readLongestStoredCatalog(), readMenuProductSession(), readRaw() (+2 more)

### Community 129 - "lib/seaweed"
Cohesion: 0.27
Nodes (9): preferLocalThemeMediaFallback(), PRODUCT_IMAGES_PUBLIC_BASE_URL, getSeaweedFilerBaseUrl(), getSeaweedMediaSource(), getStoragePublicBaseUrl(), getThemeMediaSource(), isSeaweedThemeMediaEnabled(), isStorageThemeMediaEnabled() (+1 more)

### Community 130 - "lib"
Cohesion: 0.31
Nodes (9): getGoogleAuthErrorMessage(), getProviderConflictMessage(), GOOGLE_AUTH_ERROR_MESSAGES, isAuthMethodMismatchMessage(), isProviderConflictError(), normalizeGoogleAuthErrorCode(), PROVIDER_CONFLICT_CODES, resolveConflictMessageFromText() (+1 more)

### Community 131 - "lib"
Cohesion: 0.25
Nodes (8): fetchMenuThemePack(), MenuThemePackAsset, MenuThemePackResponse, PublicMenuThemeSummary, MenuThemePackContext, MenuThemePackContextValue, MenuThemePackProvider(), preferLocalThemeAssetUrl()

### Community 132 - "free/kahve-sokagi"
Cohesion: 0.31
Nodes (9): KahveProductCard(), KahveProductCardLayout, KahveProductCardProps, productBadge(), productFooterMeta(), productSubtitle(), tagAt(), KahveProductSection() (+1 more)

### Community 133 - "lib"
Cohesion: 0.20
Nodes (5): BranchItem, DEFAULT_MENU_DIRECTORY_FILTERS, DigitalMenuDirectoryItem, MenuDirectoryFilters, MenuDirectoryStatusFilter

### Community 134 - "lib"
Cohesion: 0.22
Nodes (10): forgetOrderFlowStatus(), cancelKitchenOrder(), cancelWaiterOrder(), handoverKitchenOrderToCourier(), markKitchenDeliveredToCourier(), markWaiterServiceDelivered(), markWaiterServicePreparing(), postWaiterOrderStep() (+2 more)

### Community 135 - "lib"
Cohesion: 0.29
Nodes (9): BUSINESS_TYPE_OPTIONS, BusinessType, isWelcomeOnboardingDone(), markWelcomeOnboardingDone(), readWelcomeBusinessType(), USAGE_PURPOSE_OPTIONS, UsagePurpose, welcomeBusinessKey() (+1 more)

### Community 136 - "lib/chef"
Cohesion: 0.31
Nodes (5): GoldenScenario, ChefPriceBand, filterChefProductsByPriceBand(), inferChefPriceBandFromMessage(), productPriceValue()

### Community 137 - "lib/chef"
Cohesion: 0.31
Nodes (5): DIET_RULES, DietRule, filterChefProductsByDietMessage(), messageMatchesRule(), productViolatesRule()

### Community 138 - "themes/chef"
Cohesion: 0.36
Nodes (6): @radix-ui/react-popover@^1.1.15, @radix-ui/react-popover, PopoverContent, ActionOption, MenuChefProductActionSheet(), MenuChefProductActionSheetProps

### Community 139 - ".storybook"
Cohesion: 0.25
Nodes (4): @storybook/nextjs-vite@^10.6.0, @storybook/nextjs-vite, config, preview

### Community 140 - "scripts"
Cohesion: 0.46
Nodes (7): linkProductImage(), main(), menuProductObjectKey(), parseArgs(), productToUpdateBody(), uploadViaFiler(), uploadViaQrApi()

### Community 141 - "scripts"
Cohesion: 0.25
Nodes (6): legacyMenuAssetsRoot, legacyThemesV1Root, publicRoot, root, themesRoot, TIERS

### Community 142 - "lib/chef"
Cohesion: 0.39
Nodes (6): GET(), querySchema, getChefChatPublicConfig(), PublicMenuMeta, resolveMenuId(), chefQuickOptionToBadge()

### Community 143 - "components/ui"
Cohesion: 0.32
Nodes (7): SelectContent, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger

### Community 144 - "components/ui"
Cohesion: 0.25
Nodes (7): SIZE_STYLES, SlidingTabItem, SlidingTabSelect(), SlidingTabSelectProps, SlidingTabSelectSize, SlidingTabSelectVariant, VARIANT_STYLES

### Community 145 - "lib"
Cohesion: 0.32
Nodes (4): AiMenuImportJob, AiMenuImportJobAccepted, isAiImportJobCompleted(), isAiImportJobPending()

### Community 146 - "lib"
Cohesion: 0.32
Nodes (7): getMenuReservationsRequest(), MenuReservationPageApiResponse, MenuReservationStatus, BranchReservationsQuery, EMPTY_PAGE, listBranchReservations(), sortByReservationAtDesc()

### Community 147 - "lib"
Cohesion: 0.46
Nodes (6): branchMetaLine(), branchStatusLabel(), formatBranchAmount(), formatCancelPercent(), formatManagerShort(), formatScore()

### Community 148 - "themes/shared"
Cohesion: 0.39
Nodes (7): getOrder(), produceCampaignReward(), ProduceRewardResponse, buildQrImageUrl(), OrderSuccessOverlay(), poll(), OrderSuccessOverlayProps

### Community 150 - "free/modern-bistro"
Cohesion: 0.32
Nodes (6): LILAS_DOUX_CATEGORY_MARKS, LILAS_DOUX_STYLES, MODERN_BISTRO_BRAND_AVATAR, MODERN_BISTRO_CATEGORY_MARKS, MODERN_BISTRO_HERO_IMAGE, MODERN_BISTRO_STYLES

### Community 151 - "free/maison-noir"
Cohesion: 0.25
Nodes (6): MAISON_NOIR_CATEGORY_MARKS, MAISON_NOIR_DISPLAY, MAISON_NOIR_FONT_FACE, MAISON_NOIR_HERO_IMAGE, MAISON_NOIR_SANS, MAISON_NOIR_STYLES

### Community 152 - "themes/chef"
Cohesion: 0.33
Nodes (3): MenuChefSearchComplete(), MenuChefSearchCompleteProps, renderObject()

### Community 153 - "lib/chef"
Cohesion: 0.52
Nodes (5): isListLeadIn(), isProductListLine(), lineMentionsKnownProduct(), normalizeForMatch(), stripProductListFromReply()

### Community 154 - "lib"
Cohesion: 0.29
Nodes (5): DEMO_TRIAL_ACCOUNT_LABEL, DEMO_TRIAL_DAYS, DEMO_TRIAL_PACKAGE_CODE, DEMO_TRIAL_PACKAGE_NAME, DEMO_TRIAL_SHORT_LABEL

### Community 155 - "misc"
Cohesion: 0.38
Nodes (6): config, isPublicMenuLandingPath(), isPublicMenuSlugPath(), middleware(), PASS_PREFIXES, RESERVED_ROOT_SEGMENTS

### Community 156 - "free/luxury"
Cohesion: 0.29
Nodes (6): LUXURY_CATEGORY_EMOJIS, LUXURY_CONTACT_BG, LUXURY_FEEDBACK_BG, LUXURY_HERO_IMAGE, LUXURY_RESERVATION_BG, LUXURY_STYLES

### Community 157 - "lib"
Cohesion: 0.33
Nodes (6): branchReportParams(), getBranchAnalyticsReportRequest(), getBranchFullAnalyticsRequest(), getBranchRevenueReportRequest(), getBranchSummaryAnalyticsRequest(), getBranchWaiterPerformanceReportRequest()

### Community 158 - "lib"
Cohesion: 0.60
Nodes (5): getMyActiveMenusRequest(), listBranchesRequest(), isDemoStoreReady(), sleep(), waitForDemoStoreReady()

### Community 159 - "lib/chef"
Cohesion: 0.53
Nodes (4): MenuAnalyticsReportResponse, ChefFunnelMetrics, computeChefFunnelMetrics(), stepCount()

### Community 160 - "lib/chef"
Cohesion: 0.40
Nodes (4): zod@^4.3.6, zod, catalogProductSchema, chefSearchBodySchema

### Community 161 - "components/ui"
Cohesion: 0.60
Nodes (4): AskAssistantButton(), AskAssistantButtonProps, MiniSparkle(), QuestionWithSparkles()

### Community 162 - "lib"
Cohesion: 0.50
Nodes (4): PublicMenuApiResponse, fetchPublicMenu(), PublicMenuFetchResult, resolveLegacyQrPublicId()

### Community 164 - "lib"
Cohesion: 0.60
Nodes (3): DemoAccountStatus, demoDaysRemaining(), isDemoAccountSession()

### Community 165 - "lib"
Cohesion: 0.40
Nodes (3): CAMPAIGN_QUALIFICATION_MOMENT, OrderCampaignSummary, StampCardProgress

### Community 166 - "lib"
Cohesion: 0.60
Nodes (5): CartPricing, effectiveMonthlyPrice(), effectiveYearlyPrice(), money(), resolvePackagePricing()

### Community 167 - "lib"
Cohesion: 0.50
Nodes (4): applyLocalProductPagination(), getMenuProductsByQrRequest(), getMenuProductsPageRequest(), normalizeProductPage()

### Community 168 - "lib"
Cohesion: 0.50
Nodes (3): getPublicMenuRatingRequest(), submitPublicMenuRatingRequest(), submitPublicProductRatingRequest()

## Knowledge Gaps
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `lib` to `misc`, `lib/server`, `lib/chef`, `lib`, `lib/chef`, `lib/chef`, `lib`, `free/modern-bistro`, `lib`, `lib`, `lib`, `lib`, `lib`, `lib/server`, `lib/chef`, `lib`, `lib/chef`, `lib`, `lib`, `lib/chef`, `misc`, `lib`, `lib`, `lib`, `lib`, `free/maison-noir`, `lib`, `lib/server`, `lib`, `themes/shared`, `lib`, `lib`, `lib`, `free/kahve-sokagi`, `lib/chef`, `lib/chef`, `lib`, `lib/chef`, `lib`, `lib/chef`, `lib`, `lib/server`, `scripts`, `themes/shared`, `lib`, `lib/server`, `lib/chef`, `lib`, `lib`, `lib`, `lib`, `lib`, `lib`, `lib/chef`, `lib`, `lib`, `lib/seaweed`, `lib`, `lib/chef`, `lib`, `themes/shared`, `free/modern-bistro`, `lib`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `lib` be split into smaller, more focused modules?**
  _Cohesion score 0.014925373134328358 - nodes in this community are weakly interconnected._
- **Why does `next` connect `lib/server` to `misc`, `themes/shared`, `lib/chef`, `components/ui`, `themes/shared`, `lib/server`, `lib/server`, `lib`, `lib/server`, `misc`, `lib`, `lib`, `lib`, `orders/[orderId]`, `lib/server`, `free/kahve-sokagi`, `lib/chef`, `lib`, `lib`, `hooks`, `lib/server`, `lib`, `qr/[code]`, `lib/chef`, `themes/shared`, `lib`, `lib`, `lib`, `lib`, `themes/shared`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `misc` be split into smaller, more focused modules?**
  _Cohesion score 0.03153368370759675 - nodes in this community are weakly interconnected._
- **Why does `react` connect `themes/chef` to `misc`, `lib/chef`, `themes/shared`, `components/menu-templates`, `components/ui`, `free/kahve-sokagi`, `shared/dense`, `lib`, `themes/chef`, `free/modern-bistro`, `themes/shared`, `free/kahve-sokagi`, `components/ui`, `components/ui`, `themes/shared`, `themes/shared`, `themes/shared`, `themes/shared`, `lib/chef`, `themes/shared`, `lib`, `components/ui`, `lib`, `hooks`, `free/maison-noir`, `lib`, `lib`, `themes/shared`, `lib`, `lib`, `lib`, `lib`, `components/menu-templates`, `lib`, `hooks`, `free/luxury`, `themes/shared`, `themes/shared`, `qr/[code]`, `themes/shared`, `themes/shared`, `lib`, `lib/chef`, `free/modern-bistro`, `lib/chef`, `lib/chef`, `lib`, `themes/shared`, `components/ui`, `themes/shared`, `components/ui`, `components/ui`, `components/ui`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `lib/server` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._
- **Should `lib/chef` be split into smaller, more focused modules?**
  _Cohesion score 0.05277777777777778 - nodes in this community are weakly interconnected._