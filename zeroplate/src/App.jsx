import { useState } from "react";
import "./App.css";

const translations = {
  English: {
    brand: "ZeroPlate",
    tagline: "Smart food. Less waste. More impact.",
    language: "Language",
    loginAs: "Login as",
    emailOrId: "Email address",
    enterEmailOrId: "Enter your email address",
    password: "Password",
    enterPassword: "Enter your password",
    login: "Log in",
    logout: "Log out",
    student: "Student",
    staffRole: "Canteen Staff",
    donationRole: "Donation Organization",
    admin: "Admin",
    loginEyebrow: "SMARTER MEALS. LESS WASTE.",
    loginHeading: "Every meal counts.",
    loginHeading2: "Every plate matters.",
    loginDescription:
      "Plan meals better, reduce food waste, and connect safe surplus food with people who need it.",
    highlightTitle: "Make every meal meaningful",
    highlightSubtitle: "Plan better. Save more. Waste less.",
    loginFooter: "Small actions. Meaningful impact.",
    welcomeEyebrow: "WELCOME TO ZEROPLATE",
    loginTitle: "Log in to continue",
    loginDescriptionForm: "Choose your role and enter your login details.",
    sustainable: "SUSTAINABLE FOOD MANAGEMENT",
    welcomeDescription:
      "Smart food management to reduce waste and connect surplus food with people in need.",
    kitchen: "Kitchen Mode",
    processing: "Processing Unit Mode",
    kitchenDescription: "Predict demand and prevent food waste at the source.",
    processingDescription:
      "Log surplus batches and connect them with NGO partners.",
    openDashboard: "Open dashboard",
    dashboard: "Dashboard",
    optOut: "Meal Opt-out",
    surplus: "Log Surplus",
    safety: "Safety Check",
    ngo: "NGO Matching",
    impact: "Impact",
    home: "Home",
    management: "ZeroPlate Management",
    pageDescription: "Manage food efficiently. Make every meal count.",
    today: "Today's Kitchen Overview",
    unitTitle: "Processing Unit Dashboard",
    demand: "Predicted Demand",
    planned: "Planned Quantity",
    surplusFood: "Estimated Surplus",
    meals: "Meals saved",
    mealsUnit: "meals",
    aiForecast: "AI FORECAST",
    mealForecast: "Today's Meal Forecast",
    demoPrediction: "Demo prediction",
    plannedLabel: "Planned",
    predictedLabel: "Predicted",
    expectedConsumption: "84% of planned meals are expected to be consumed.",
    cookLess: "Recommendation",
    cookLessText: "Cook 80 fewer meals.",
    wasteReduction: "Waste reduction",
    secondBatch: "Second batch needed?",
    yes: "Yes, prepare",
    no: "Not needed",
    serviceAlert: "SERVICE-TIME ALERT",
    checkDemand: "Check demand before preparing the next batch.",
    secondBatchRequired: "Second batch required. Notify kitchen staff.",
    secondBatchNotRequired: "Second batch not required.",
    quickActions: "QUICK ACTIONS",
    manageMeals: "Manage today's meals",
    recordSkippedMeals: "Record skipped meals",
    recordRemainingFood: "Record remaining food",
    checkFoodSafety: "Check food safety",
    findDonationPartners: "Find donation partners",
    optTitle: "Skip a Meal",
    optDesc: "Tell the kitchen if you will not be eating a meal.",
    meal: "Select meal",
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner",
    cutoff: "Cutoff time: 8:00 AM",
    submit: "Confirm Opt-out",
    success: "Your meal opt-out has been recorded!",
    studentMealManagement: "STUDENT MEAL MANAGEMENT",
    surplusTitle: "Surplus Food Details",
    surplusDescription:
      "Record leftover food for staff review and donation matching.",
    quantity: "Quantity (kg)",
    enterQuantity: "e.g. 12",
    foodType: "Food type",
    rice: "Rice",
    chapati: "Chapati",
    vegetables: "Vegetables",
    dal: "Dal",
    other: "Other",
    time: "Prepared time",
    temperature: "Temperature (°C)",
    enterTemperature: "e.g. 4",
    check: "Check Food Safety",
    safe: "Passed initial safety checks",
    unsafe: "Requires staff verification",
    log: "Log Surplus",
    recordedForReview: "Surplus batch recorded for staff review.",
    foodRedistribution: "FOOD REDISTRIBUTION",
    foodSafety: "FOOD SAFETY",
    safetyDescription:
      "Safety checks are rule-based. Staff must verify food before donation.",
    batchDetails: "Batch details",
    batchDetailsDescription:
      "Quantity, food type, and prepared time recorded.",
    temperatureCheck: "Temperature check",
    temperatureDescription: "Recorded temperature is available for review.",
    staffVerification: "Staff verification",
    staffVerificationDescription:
      "Final approval is required before donation.",
    verified: "Mark as verified",
    verifiedDemo: "Verified by staff (demo)",
    match: "Nearby NGO Partners",
    pickup: "Pickup time",
    capacity: "Capacity",
    sustainableRedistribution: "SUSTAINABLE REDISTRIBUTION",
    samplePartners:
      "Sample partners for the prototype. Connect real NGO data through your backend.",
    requestPickup: "Request Pickup",
    pickupRecorded: "Pickup request recorded for demo.",
    impactTitle: "Our Environmental Impact",
    kgSaved: "Food saved (kg)",
    donated: "Meals donated",
    emissions: "Emissions avoided (kg CO₂)",
    sustainabilityReport: "SUSTAINABILITY REPORT",
    sampleImpact:
      "Sample impact figures for demonstration. Replace with actual database records.",
    apiSample: "Sample data",
    apiConnected: "Connected to backend",
    verifiedBy: "Verified by staff",

    fullName: "Full name",
    enterFullName: "Enter your full name",
    confirmPassword: "Confirm password",
    reenterPassword: "Re-enter your password",
    passwordHint:
      "Password must be at least 6 characters and include a number and a special character.",
    createAccount: "Create account",
    alreadyAccount: "Already have an account?",
    dontHaveAccount: "Don’t have an account?",
    signUp: "Sign up",
    forgotPassword: "Forgot password?",
    resetPassword: "Reset your password",
    resetDescription: "Enter your email address to request a reset.",
    requestReset: "Request reset",
    rememberPassword: "Remember your password?",
    signupDescription: "Enter your details to create an account.",
    validEmail: "Please enter a valid email address.",
    validLoginEmail: "Please enter a valid email address containing @.",
    validPassword:
      "Password must be at least 6 characters and include a number and a special character.",
    enterName: "Please enter your full name.",
    passwordsNoMatch: "Passwords do not match.",
    signupSuccess:
      "Demo sign-up complete. You can now log in with your email and password.",
    resetDemo:
      "Demo only: password reset is not connected to an email service yet.",
  },

  Kannada: {
    brand: "ಝೀರೋಪ್ಲೇಟ್",
    tagline: "ಉತ್ತಮ ಆಹಾರ. ಕಡಿಮೆ ವ್ಯರ್ಥ. ಹೆಚ್ಚಿನ ಪರಿಣಾಮ.",
    language: "ಭಾಷೆ",
    loginAs: "ಯಾವ ಪಾತ್ರದಲ್ಲಿ ಪ್ರವೇಶಿಸುತ್ತೀರಿ",
    emailOrId: "ಇಮೇಲ್ ವಿಳಾಸ",
    enterEmailOrId: "ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ",
    password: "ಪಾಸ್‌ವರ್ಡ್",
    enterPassword: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
    login: "ಲಾಗಿನ್",
    logout: "ಲಾಗ್ ಔಟ್",
    student: "ವಿದ್ಯಾರ್ಥಿ",
    staffRole: "ಕ್ಯಾಂಟೀನ್ ಸಿಬ್ಬಂದಿ",
    donationRole: "ದಾನ ಸಂಸ್ಥೆ",
    admin: "ನಿರ್ವಾಹಕರು",
    loginEyebrow: "ಉತ್ತಮ ಊಟ. ಕಡಿಮೆ ವ್ಯರ್ಥ.",
    loginHeading: "ಪ್ರತಿ ಊಟವೂ ಮುಖ್ಯ.",
    loginHeading2: "ಪ್ರತಿ ತಟ್ಟೆಯೂ ಮಹತ್ವದ್ದು.",
    loginDescription:
      "ಊಟವನ್ನು ಉತ್ತಮವಾಗಿ ಯೋಜಿಸಿ, ಆಹಾರ ವ್ಯರ್ಥವನ್ನು ಕಡಿಮೆ ಮಾಡಿ ಮತ್ತು ಸುರಕ್ಷಿತ ಉಳಿದ ಆಹಾರವನ್ನು ಅಗತ್ಯವಿರುವವರಿಗೆ ತಲುಪಿಸಿ.",
    highlightTitle: "ಪ್ರತಿ ಊಟಕ್ಕೂ ಅರ್ಥಪೂರ್ಣತೆ ನೀಡಿ",
    highlightSubtitle: "ಉತ್ತಮವಾಗಿ ಯೋಜಿಸಿ. ಹೆಚ್ಚು ಉಳಿಸಿ. ವ್ಯರ್ಥ ಕಡಿಮೆ ಮಾಡಿ.",
    loginFooter: "ಸಣ್ಣ ಪ್ರಯತ್ನಗಳು. ಮಹತ್ವದ ಪರಿಣಾಮ.",
    welcomeEyebrow: "ಝೀರೋಪ್ಲೇಟ್‌ಗೆ ಸ್ವಾಗತ",
    loginTitle: "ಮುಂದುವರಿಯಲು ಲಾಗಿನ್ ಮಾಡಿ",
    loginDescriptionForm:
      "ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಲಾಗಿನ್ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",
    sustainable: "ಸುಸ್ಥಿರ ಆಹಾರ ನಿರ್ವಹಣೆ",
    welcomeDescription:
      "ಆಹಾರ ವ್ಯರ್ಥವನ್ನು ಕಡಿಮೆ ಮಾಡಿ, ಉಳಿದ ಆಹಾರವನ್ನು ಅಗತ್ಯವಿರುವವರಿಗೆ ತಲುಪಿಸಲು ಸಹಾಯ ಮಾಡುವ ಸ್ಮಾರ್ಟ್ ಆಹಾರ ನಿರ್ವಹಣೆ.",
    kitchen: "ಅಡುಗೆಮನೆ ಮೋಡ್",
    processing: "ಸಂಸ್ಕರಣಾ ಘಟಕ ಮೋಡ್",
    kitchenDescription:
      "ಬೇಡಿಕೆಯನ್ನು ಊಹಿಸಿ ಮತ್ತು ಆಹಾರ ವ್ಯರ್ಥವನ್ನು ಆರಂಭದಲ್ಲೇ ತಡೆಯಿರಿ.",
    processingDescription:
      "ಉಳಿದ ಆಹಾರದ ಬ್ಯಾಚ್‌ಗಳನ್ನು ದಾಖಲಿಸಿ ಮತ್ತು NGO ಪಾಲುದಾರರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿ.",
    openDashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ",
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    optOut: "ಊಟ ರದ್ದು",
    surplus: "ಉಳಿದ ಆಹಾರ ದಾಖಲಿಸಿ",
    safety: "ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ",
    ngo: "NGO ಹೊಂದಾಣಿಕೆ",
    impact: "ಪರಿಣಾಮ",
    home: "ಮುಖಪುಟ",
    management: "ಝೀರೋಪ್ಲೇಟ್ ನಿರ್ವಹಣೆ",
    pageDescription: "ಆಹಾರವನ್ನು ಪರಿಣಾಮಕಾರಿಯಾಗಿ ನಿರ್ವಹಿಸಿ. ಪ್ರತಿ ಊಟವೂ ಮುಖ್ಯ.",
    today: "ಇಂದಿನ ಅಡುಗೆಮನೆ ಮಾಹಿತಿ",
    unitTitle: "ಸಂಸ್ಕರಣಾ ಘಟಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    demand: "ಊಹಿಸಿದ ಬೇಡಿಕೆ",
    planned: "ಯೋಜಿತ ಪ್ರಮಾಣ",
    surplusFood: "ಅಂದಾಜು ಉಳಿಕೆ",
    meals: "ಉಳಿಸಿದ ಊಟಗಳು",
    mealsUnit: "ಊಟಗಳು",
    aiForecast: "AI ಮುನ್ಸೂಚನೆ",
    mealForecast: "ಇಂದಿನ ಊಟದ ಮುನ್ಸೂಚನೆ",
    demoPrediction: "ಪ್ರಾತ್ಯಕ್ಷಿಕೆಯ ಮುನ್ಸೂಚನೆ",
    plannedLabel: "ಯೋಜಿತ",
    predictedLabel: "ಊಹಿಸಿದ",
    expectedConsumption: "ಯೋಜಿತ ಊಟಗಳಲ್ಲಿ 84% ಬಳಕೆಯಾಗುವ ನಿರೀಕ್ಷೆಯಿದೆ.",
    cookLess: "ಶಿಫಾರಸು",
    cookLessText: "80 ಊಟಗಳನ್ನು ಕಡಿಮೆ ತಯಾರಿಸಿ.",
    wasteReduction: "ವ್ಯರ್ಥ ಕಡಿತ",
    secondBatch: "ಎರಡನೇ ಬ್ಯಾಚ್ ಅಗತ್ಯವಿದೆಯೇ?",
    yes: "ಹೌದು, ತಯಾರಿಸಿ",
    no: "ಅಗತ್ಯವಿಲ್ಲ",
    serviceAlert: "ಸೇವಾ ಸಮಯದ ಸೂಚನೆ",
    checkDemand: "ಮುಂದಿನ ಬ್ಯಾಚ್ ತಯಾರಿಸುವ ಮೊದಲು ಬೇಡಿಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
    secondBatchRequired:
      "ಎರಡನೇ ಬ್ಯಾಚ್ ಅಗತ್ಯವಿದೆ. ಅಡುಗೆಮನೆ ಸಿಬ್ಬಂದಿಗೆ ತಿಳಿಸಿ.",
    secondBatchNotRequired: "ಎರಡನೇ ಬ್ಯಾಚ್ ಅಗತ್ಯವಿಲ್ಲ.",
    quickActions: "ತ್ವರಿತ ಕಾರ್ಯಗಳು",
    manageMeals: "ಇಂದಿನ ಊಟಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
    recordSkippedMeals: "ಬಿಡಲಾದ ಊಟಗಳನ್ನು ದಾಖಲಿಸಿ",
    recordRemainingFood: "ಉಳಿದ ಆಹಾರವನ್ನು ದಾಖಲಿಸಿ",
    checkFoodSafety: "ಆಹಾರ ಸುರಕ್ಷತೆ ಪರಿಶೀಲಿಸಿ",
    findDonationPartners: "ದಾನ ಪಾಲುದಾರರನ್ನು ಹುಡುಕಿ",
    optTitle: "ಒಂದು ಊಟವನ್ನು ಬಿಡಿ",
    optDesc: "ನೀವು ಊಟ ಮಾಡುವುದಿಲ್ಲದಿದ್ದರೆ ಅಡುಗೆಮನೆಗೆ ತಿಳಿಸಿ.",
    meal: "ಊಟ ಆಯ್ಕೆಮಾಡಿ",
    breakfast: "ಉಪಾಹಾರ",
    lunch: "ಮಧ್ಯಾಹ್ನದ ಊಟ",
    dinner: "ರಾತ್ರಿ ಊಟ",
    cutoff: "ಕೊನೆಯ ಸಮಯ: ಬೆಳಿಗ್ಗೆ 8:00",
    submit: "ಊಟ ರದ್ದತಿಯನ್ನು ದೃಢೀಕರಿಸಿ",
    success: "ನಿಮ್ಮ ಊಟ ರದ್ದತಿ ದಾಖಲಿಸಲಾಗಿದೆ!",
    studentMealManagement: "ವಿದ್ಯಾರ್ಥಿ ಊಟ ನಿರ್ವಹಣೆ",
    surplusTitle: "ಉಳಿದ ಆಹಾರದ ವಿವರಗಳು",
    surplusDescription:
      "ಸಿಬ್ಬಂದಿ ಪರಿಶೀಲನೆ ಮತ್ತು ದಾನ ಹೊಂದಾಣಿಕೆಗಾಗಿ ಉಳಿದ ಆಹಾರವನ್ನು ದಾಖಲಿಸಿ.",
    quantity: "ಪ್ರಮಾಣ (ಕೆಜಿ)",
    enterQuantity: "ಉದಾ. 12",
    foodType: "ಆಹಾರದ ವಿಧ",
    rice: "ಅಕ್ಕಿ",
    chapati: "ಚಪಾತಿ",
    vegetables: "ತರಕಾರಿಗಳು",
    dal: "ಬೇಳೆ",
    other: "ಇತರೆ",
    time: "ತಯಾರಿಸಿದ ಸಮಯ",
    temperature: "ತಾಪಮಾನ (°C)",
    enterTemperature: "ಉದಾ. 4",
    check: "ಆಹಾರ ಸುರಕ್ಷತೆ ಪರಿಶೀಲಿಸಿ",
    safe: "ಆರಂಭಿಕ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡಿದೆ",
    unsafe: "ಸಿಬ್ಬಂದಿ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ",
    log: "ಉಳಿದ ಆಹಾರ ದಾಖಲಿಸಿ",
    recordedForReview:
      "ಉಳಿದ ಆಹಾರದ ಬ್ಯಾಚ್ ಸಿಬ್ಬಂದಿ ಪರಿಶೀಲನೆಗಾಗಿ ದಾಖಲಿಸಲಾಗಿದೆ.",
    foodRedistribution: "ಆಹಾರ ಮರುಹಂಚಿಕೆ",
    foodSafety: "ಆಹಾರ ಸುರಕ್ಷತೆ",
    safetyDescription:
      "ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ ನಿಯಮಾಧಾರಿತವಾಗಿದೆ. ದಾನ ಮಾಡುವ ಮೊದಲು ಸಿಬ್ಬಂದಿ ಆಹಾರವನ್ನು ಪರಿಶೀಲಿಸಬೇಕು.",
    batchDetails: "ಬ್ಯಾಚ್ ವಿವರಗಳು",
    batchDetailsDescription:
      "ಪ್ರಮಾಣ, ಆಹಾರದ ವಿಧ ಮತ್ತು ತಯಾರಿಸಿದ ಸಮಯ ದಾಖಲಿಸಲಾಗಿದೆ.",
    temperatureCheck: "ತಾಪಮಾನ ಪರಿಶೀಲನೆ",
    temperatureDescription: "ದಾಖಲಿಸಿದ ತಾಪಮಾನ ಪರಿಶೀಲನೆಗೆ ಲಭ್ಯವಿದೆ.",
    staffVerification: "ಸಿಬ್ಬಂದಿ ಪರಿಶೀಲನೆ",
    staffVerificationDescription: "ದಾನ ಮಾಡುವ ಮೊದಲು ಅಂತಿಮ ಅನುಮೋದನೆ ಅಗತ್ಯವಿದೆ.",
    verified: "ಪರಿಶೀಲಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ",
    verifiedDemo: "ಸಿಬ್ಬಂದಿಯಿಂದ ಪರಿಶೀಲಿಸಲಾಗಿದೆ (ಪ್ರಾತ್ಯಕ್ಷಿಕೆ)",
    match: "ಹತ್ತಿರದ NGO ಪಾಲುದಾರರು",
    pickup: "ತೆಗೆದುಕೊಂಡು ಹೋಗುವ ಸಮಯ",
    capacity: "ಸಾಮರ್ಥ್ಯ",
    sustainableRedistribution: "ಸುಸ್ಥಿರ ಮರುಹಂಚಿಕೆ",
    samplePartners:
      "ಪ್ರಾತ್ಯಕ್ಷಿಕೆಗಾಗಿ ಮಾದರಿ ಪಾಲುದಾರರು. ನಿಮ್ಮ ಬ್ಯಾಕೆಂಡ್ ಮೂಲಕ ನೈಜ NGO ಮಾಹಿತಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    requestPickup: "ತೆಗೆದುಕೊಂಡು ಹೋಗಲು ವಿನಂತಿಸಿ",
    pickupRecorded: "ಪ್ರಾತ್ಯಕ್ಷಿಕೆಗಾಗಿ ಪಿಕಪ್ ವಿನಂತಿ ದಾಖಲಿಸಲಾಗಿದೆ.",
    impactTitle: "ನಮ್ಮ ಪರಿಸರದ ಮೇಲಿನ ಪರಿಣಾಮ",
    kgSaved: "ಉಳಿಸಿದ ಆಹಾರ (ಕೆಜಿ)",
    donated: "ದಾನ ಮಾಡಿದ ಊಟಗಳು",
    emissions: "ತಪ್ಪಿಸಿದ ಹೊರಸೂಸುವಿಕೆ (ಕೆಜಿ CO₂)",
    sustainabilityReport: "ಸುಸ್ಥಿರತೆಯ ವರದಿ",
    sampleImpact:
      "ಪ್ರಾತ್ಯಕ್ಷಿಕೆಗಾಗಿ ಮಾದರಿ ಪರಿಣಾಮದ ಅಂಕಿಅಂಶಗಳು. ನೈಜ ಡೇಟಾಬೇಸ್ ದಾಖಲೆಗಳಿಂದ ಬದಲಾಯಿಸಿ.",
    apiSample: "ಮಾದರಿ ಡೇಟಾ",
    apiConnected: "ಬ್ಯಾಕೆಂಡ್‌ಗೆ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ",
    verifiedBy: "ಸಿಬ್ಬಂದಿಯಿಂದ ಪರಿಶೀಲಿಸಲಾಗಿದೆ",

    fullName: "ಪೂರ್ಣ ಹೆಸರು",
    enterFullName: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    confirmPassword: "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
    reenterPassword: "ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತೆ ನಮೂದಿಸಿ",
    passwordHint:
      "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಬೇಕು ಮತ್ತು ಒಂದು ಸಂಖ್ಯೆ ಹಾಗೂ ವಿಶೇಷ ಚಿಹ್ನೆ ಇರಬೇಕು.",
    createAccount: "ಖಾತೆ ರಚಿಸಿ",
    alreadyAccount: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?",
    dontHaveAccount: "ಖಾತೆ ಇಲ್ಲವೇ?",
    signUp: "ಸೈನ್ ಅಪ್",
    forgotPassword: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?",
    resetPassword: "ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ",
    resetDescription: "ಮರುಹೊಂದಿಸುವ ವಿನಂತಿಗಾಗಿ ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.",
    requestReset: "ಮರುಹೊಂದಿಸಲು ವಿನಂತಿಸಿ",
    rememberPassword: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನೆನಪಿದೆಯೇ?",
    signupDescription: "ಖಾತೆ ರಚಿಸಲು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",
    validEmail: "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.",
    validLoginEmail: "ದಯವಿಟ್ಟು @ ಹೊಂದಿರುವ ಸರಿಯಾದ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.",
    validPassword:
      "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಬೇಕು ಮತ್ತು ಒಂದು ಸಂಖ್ಯೆ ಹಾಗೂ ವಿಶೇಷ ಚಿಹ್ನೆ ಇರಬೇಕು.",
    enterName: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
    passwordsNoMatch: "ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.",
    signupSuccess:
      "ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಸೈನ್ ಅಪ್ ಪೂರ್ಣಗೊಂಡಿದೆ. ಈಗ ನಿಮ್ಮ ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ ಲಾಗಿನ್ ಮಾಡಬಹುದು.",
    resetDemo:
      "ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾತ್ರ: ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ವ್ಯವಸ್ಥೆ ಇನ್ನೂ ಇಮೇಲ್ ಸೇವೆಗೆ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ.",
  },

  Hindi: {
    brand: "ज़ीरोप्लेट",
    tagline: "स्मार्ट भोजन। कम बर्बादी। अधिक प्रभाव।",
    language: "भाषा",
    loginAs: "किस रूप में लॉग इन करें",
    emailOrId: "ईमेल पता",
    enterEmailOrId: "अपना ईमेल पता दर्ज करें",
    password: "पासवर्ड",
    enterPassword: "अपना पासवर्ड दर्ज करें",
    login: "लॉग इन",
    logout: "लॉग आउट",
    student: "विद्यार्थी",
    staffRole: "कैंटीन कर्मचारी",
    donationRole: "दान संस्था",
    admin: "प्रशासक",
    loginEyebrow: "बेहतर भोजन। कम बर्बादी।",
    loginHeading: "हर भोजन मायने रखता है।",
    loginHeading2: "हर थाली महत्वपूर्ण है।",
    loginDescription:
      "भोजन की बेहतर योजना बनाएँ, बर्बादी कम करें और सुरक्षित बचा हुआ भोजन ज़रूरतमंद लोगों तक पहुँचाएँ।",
    highlightTitle: "हर भोजन को सार्थक बनाएँ",
    highlightSubtitle: "बेहतर योजना। अधिक बचत। कम बर्बादी।",
    loginFooter: "छोटे कदम। बड़ा प्रभाव।",
    welcomeEyebrow: "ज़ीरोप्लेट में आपका स्वागत है",
    loginTitle: "जारी रखने के लिए लॉग इन करें",
    loginDescriptionForm: "अपनी भूमिका चुनें और लॉग इन विवरण दर्ज करें।",
    sustainable: "टिकाऊ खाद्य प्रबंधन",
    welcomeDescription:
      "खाद्य बर्बादी कम करने और बचा हुआ भोजन ज़रूरतमंद लोगों तक पहुँचाने के लिए स्मार्ट खाद्य प्रबंधन।",
    kitchen: "रसोई मोड",
    processing: "प्रसंस्करण इकाई मोड",
    kitchenDescription:
      "माँग का अनुमान लगाएँ और शुरुआत से ही भोजन की बर्बादी रोकें।",
    processingDescription:
      "बचे हुए भोजन के बैच दर्ज करें और NGO सहयोगियों से जोड़ें।",
    openDashboard: "डैशबोर्ड खोलें",
    dashboard: "डैशबोर्ड",
    optOut: "भोजन छोड़ें",
    surplus: "बचा हुआ भोजन दर्ज करें",
    safety: "सुरक्षा जाँच",
    ngo: "NGO मिलान",
    impact: "प्रभाव",
    home: "होम",
    management: "ज़ीरोप्लेट प्रबंधन",
    pageDescription: "भोजन का कुशल प्रबंधन करें। हर भोजन मायने रखता है।",
    today: "आज की रसोई का विवरण",
    unitTitle: "प्रसंस्करण इकाई डैशबोर्ड",
    demand: "अनुमानित माँग",
    planned: "नियोजित मात्रा",
    surplusFood: "अनुमानित अतिरिक्त भोजन",
    meals: "बचाए गए भोजन",
    mealsUnit: "भोजन",
    aiForecast: "AI अनुमान",
    mealForecast: "आज के भोजन का अनुमान",
    demoPrediction: "डेमो अनुमान",
    plannedLabel: "नियोजित",
    predictedLabel: "अनुमानित",
    expectedConsumption: "नियोजित भोजन में से 84% के उपयोग की उम्मीद है।",
    cookLess: "सुझाव",
    cookLessText: "80 भोजन कम तैयार करें।",
    wasteReduction: "बर्बादी में कमी",
    secondBatch: "क्या दूसरा बैच चाहिए?",
    yes: "हाँ, तैयार करें",
    no: "ज़रूरत नहीं",
    serviceAlert: "सेवा समय की सूचना",
    checkDemand: "अगला बैच तैयार करने से पहले माँग जाँचें।",
    secondBatchRequired:
      "दूसरा बैच आवश्यक है। रसोई कर्मचारियों को सूचित करें।",
    secondBatchNotRequired: "दूसरा बैच आवश्यक नहीं है।",
    quickActions: "त्वरित कार्य",
    manageMeals: "आज के भोजन प्रबंधित करें",
    recordSkippedMeals: "छोड़े गए भोजन दर्ज करें",
    recordRemainingFood: "बचा हुआ भोजन दर्ज करें",
    checkFoodSafety: "भोजन की सुरक्षा जाँचें",
    findDonationPartners: "दान सहयोगी खोजें",
    optTitle: "एक भोजन छोड़ें",
    optDesc: "यदि आप भोजन नहीं करेंगे, तो रसोई को बताएँ।",
    meal: "भोजन चुनें",
    breakfast: "नाश्ता",
    lunch: "दोपहर का भोजन",
    dinner: "रात का भोजन",
    cutoff: "अंतिम समय: सुबह 8:00 बजे",
    submit: "भोजन छोड़ने की पुष्टि करें",
    success: "आपका भोजन छोड़ने का अनुरोध दर्ज हो गया!",
    studentMealManagement: "विद्यार्थी भोजन प्रबंधन",
    surplusTitle: "बचे हुए भोजन का विवरण",
    surplusDescription:
      "कर्मचारी जाँच और दान मिलान के लिए बचा हुआ भोजन दर्ज करें।",
    quantity: "मात्रा (किग्रा)",
    enterQuantity: "जैसे 12",
    foodType: "भोजन का प्रकार",
    rice: "चावल",
    chapati: "चपाती",
    vegetables: "सब्ज़ियाँ",
    dal: "दाल",
    other: "अन्य",
    time: "तैयार करने का समय",
    temperature: "तापमान (°C)",
    enterTemperature: "जैसे 4",
    check: "भोजन की सुरक्षा जाँचें",
    safe: "प्रारंभिक सुरक्षा जाँच सफल",
    unsafe: "कर्मचारी की जाँच आवश्यक है",
    log: "बचा हुआ भोजन दर्ज करें",
    recordedForReview:
      "बचा हुआ भोजन कर्मचारी की जाँच के लिए दर्ज किया गया।",
    foodRedistribution: "भोजन का पुनर्वितरण",
    foodSafety: "भोजन सुरक्षा",
    safetyDescription:
      "सुरक्षा जाँच नियमों पर आधारित है। दान से पहले कर्मचारी को भोजन सत्यापित करना होगा।",
    batchDetails: "बैच का विवरण",
    batchDetailsDescription:
      "मात्रा, भोजन का प्रकार और तैयार करने का समय दर्ज है।",
    temperatureCheck: "तापमान जाँच",
    temperatureDescription: "दर्ज किया गया तापमान जाँच के लिए उपलब्ध है।",
    staffVerification: "कर्मचारी सत्यापन",
    staffVerificationDescription: "दान से पहले अंतिम स्वीकृति आवश्यक है।",
    verified: "सत्यापित के रूप में चिह्नित करें",
    verifiedDemo: "कर्मचारी द्वारा सत्यापित (डेमो)",
    match: "नज़दीकी NGO सहयोगी",
    pickup: "ले जाने का समय",
    capacity: "क्षमता",
    sustainableRedistribution: "टिकाऊ पुनर्वितरण",
    samplePartners:
      "प्रोटोटाइप के लिए नमूना सहयोगी। अपने बैकएंड से वास्तविक NGO डेटा जोड़ें।",
    requestPickup: "पिकअप का अनुरोध करें",
    pickupRecorded: "डेमो के लिए पिकअप अनुरोध दर्ज किया गया।",
    impactTitle: "हमारा पर्यावरणीय प्रभाव",
    kgSaved: "बचाया गया भोजन (किग्रा)",
    donated: "दान किए गए भोजन",
    emissions: "बचाया गया उत्सर्जन (किग्रा CO₂)",
    sustainabilityReport: "टिकाऊपन रिपोर्ट",
    sampleImpact:
      "डेमो के लिए नमूना प्रभाव आँकड़े। इन्हें वास्तविक डेटाबेस रिकॉर्ड से बदलें।",
    apiSample: "नमूना डेटा",
    apiConnected: "बैकएंड से जुड़ा हुआ",
    verifiedBy: "कर्मचारी द्वारा सत्यापित",

    fullName: "पूरा नाम",
    enterFullName: "अपना पूरा नाम दर्ज करें",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    reenterPassword: "पासवर्ड फिर से दर्ज करें",
    passwordHint:
      "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए और उसमें एक संख्या तथा विशेष चिन्ह होना चाहिए।",
    createAccount: "खाता बनाएँ",
    alreadyAccount: "क्या आपका पहले से खाता है?",
    dontHaveAccount: "खाता नहीं है?",
    signUp: "साइन अप",
    forgotPassword: "पासवर्ड भूल गए?",
    resetPassword: "पासवर्ड रीसेट करें",
    resetDescription: "रीसेट अनुरोध के लिए अपना ईमेल पता दर्ज करें।",
    requestReset: "रीसेट का अनुरोध करें",
    rememberPassword: "पासवर्ड याद है?",
    signupDescription: "खाता बनाने के लिए अपना विवरण दर्ज करें।",
    validEmail: "कृपया सही ईमेल पता दर्ज करें।",
    validLoginEmail: "कृपया @ वाला सही ईमेल पता दर्ज करें।",
    validPassword:
      "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए और उसमें एक संख्या तथा विशेष चिन्ह होना चाहिए।",
    enterName: "कृपया अपना पूरा नाम दर्ज करें।",
    passwordsNoMatch: "पासवर्ड मेल नहीं खाते।",
    signupSuccess:
      "डेमो साइन अप पूरा हुआ। अब आप अपने ईमेल और पासवर्ड से लॉग इन कर सकते हैं।",
    resetDemo:
      "केवल डेमो: पासवर्ड रीसेट अभी ईमेल सेवा से जुड़ा नहीं है।",
  },
};

const roles = ["student", "staffRole", "donationRole", "admin"];

const sampleNGOs = [
  {
    name: "Helping Hands Foundation",
    distance: "2.4 km",
    capacity: "50 meals",
    time: "12:30 PM",
  },
  {
    name: "Annapoorna Seva Trust",
    distance: "4.1 km",
    capacity: "100 meals",
    time: "1:00 PM",
  },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/;

function Metric({ title, value, unit, icon }) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <span>{title}</span>
        <span className="metric-icon">{icon}</span>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-unit">{unit}</div>
    </div>
  );
}

function QuickAction({ icon, title, desc, onClick }) {
  return (
    <button className="quick-action" onClick={onClick}>
      <span className="quick-icon">{icon}</span>
      <strong>{title}</strong>
      <small>{desc}</small>
      <span className="quick-arrow">→</span>
    </button>
  );
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState("student");
  const [loginId, setLoginId] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [language, setLanguage] = useState("English");
  const [mode, setMode] = useState("");
  const [page, setPage] = useState("dashboard");
  const [meal, setMeal] = useState("lunch");
  const [optedOut, setOptedOut] = useState(false);
  const [secondBatch, setSecondBatch] = useState(false);
  const [quantity, setQuantity] = useState("");
  const [foodType, setFoodType] = useState("rice");
  const [temperature, setTemperature] = useState("");
  const [preparedTime, setPreparedTime] = useState("");
  const [safetyResult, setSafetyResult] = useState("");
  const [logged, setLogged] = useState(false);
  const [verified, setVerified] = useState(false);
  const [apiStatus, setApiStatus] = useState("apiSample");

  const [authPage, setAuthPage] = useState("login");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [authMessage, setAuthMessage] = useState("");

  const t = translations[language] || translations.English;
  const API_URL = "http://localhost:5000/api";

  async function sendToBackend(endpoint, data) {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("API request failed");

      setApiStatus("apiConnected");
      return await response.json();
    } catch (error) {
      console.log("Backend unavailable:", error.message);
      setApiStatus("apiSample");
      return null;
    }
  }

  function handleLogin(event) {
    event.preventDefault();
    setAuthMessage("");

    if (!emailPattern.test(loginId.trim())) {
      setAuthMessage(t.validLoginEmail);
      return;
    }

    if (!passwordPattern.test(loginPassword)) {
      setAuthMessage(t.validPassword);
      return;
    }

    setLoggedIn(true);

    if (role === "student") {
      setMode("student");
      setPage("optOut");
    } else if (role === "staffRole") {
      setMode("kitchen");
      setPage("dashboard");
    } else if (role === "donationRole") {
      setMode("donation");
      setPage("ngo");
    } else {
      setMode("admin");
      setPage("dashboard");
    }
  }

  function handleSignup(event) {
    event.preventDefault();
    setAuthMessage("");

    if (!signupName.trim()) {
      setAuthMessage(t.enterName);
      return;
    }

    if (!emailPattern.test(signupEmail.trim())) {
      setAuthMessage(t.validEmail);
      return;
    }

    if (!passwordPattern.test(signupPassword)) {
      setAuthMessage(t.validPassword);
      return;
    }

    if (signupPassword !== confirmPassword) {
      setAuthMessage(t.passwordsNoMatch);
      return;
    }

    setLoginId(signupEmail.trim());
    setLoginPassword("");
    setAuthPage("login");
    setAuthMessage(t.signupSuccess);
  }

  function handleForgotPassword(event) {
    event.preventDefault();
    setAuthMessage("");

    if (!emailPattern.test(loginId.trim())) {
      setAuthMessage(t.validEmail);
      return;
    }

    setAuthMessage(t.resetDemo);
  }

  function handleLogout() {
    setLoggedIn(false);
    setLoginId("");
    setLoginPassword("");
    setMode("");
    setPage("dashboard");
    setOptedOut(false);
    setLogged(false);
    setVerified(false);
    setSafetyResult("");
    setAuthPage("login");
    setAuthMessage("");
  }

  function submitOptOut() {
    setOptedOut(true);
    sendToBackend("/meal-opt-out", {
      meal,
      date: new Date().toISOString().slice(0, 10),
    });
  }

  function checkSafety() {
    const temp = Number(temperature);
    const time = new Date(preparedTime);
    const validTime = preparedTime && !Number.isNaN(time.getTime());
    const validTemp = temperature !== "" && Number.isFinite(temp);

    const passed =
      Number(quantity) > 0 &&
      validTemp &&
      validTime &&
      temp >= 0 &&
      temp <= 5;

    setSafetyResult(passed ? "safe" : "unsafe");
  }

  function logSurplus() {
    setLogged(true);
    sendToBackend("/surplus", {
      quantity: Number(quantity),
      foodType,
      temperature: Number(temperature),
      preparedTime,
      safetyResult,
    });
  }

  function handleVerify() {
    setVerified(true);
    sendToBackend("/surplus/verify", {
      quantity: Number(quantity),
      foodType,
      verifiedBy: "Staff",
    });
  }

  const allNavItems = [
    ["dashboard", t.dashboard],
    ["optOut", t.optOut],
    ["surplus", t.surplus],
    ["safety", t.safety],
    ["ngo", t.ngo],
    ["impact", t.impact],
  ];

  const rolePages = {
    student: ["optOut"],
    staffRole: ["dashboard", "surplus", "safety", "impact"],
    donationRole: ["ngo", "impact"],
    admin: ["dashboard", "optOut", "surplus", "safety", "ngo", "impact"],
  };

  const navItems = allNavItems.filter(([key]) =>
    rolePages[role]?.includes(key)
  );

  const pageTitles = {
    dashboard: t.dashboard,
    optOut: t.optOut,
    surplus: t.surplus,
    safety: t.safety,
    ngo: t.ngo,
    impact: t.impact,
  };

  const dateLocale =
    language === "Kannada" ? "kn-IN" : language === "Hindi" ? "hi-IN" : "en-IN";

  if (!loggedIn) {
    return (
      <main className="login-page">
        <section className="login-visual">
          <div className="login-brand">
            <img src="/logo.png" alt={t.brand} className="login-logo" />
            <span>{t.brand}</span>
          </div>

          <div className="login-message">
            <p className="login-eyebrow">{t.loginEyebrow}</p>
            <h1>
              {t.loginHeading}
              <br />
              <span>{t.loginHeading2}</span>
            </h1>
            <p>{t.loginDescription}</p>

            <div className="login-highlight">
              <span>♻</span>
              <div>
                <strong>{t.highlightTitle}</strong>
                <small>{t.highlightSubtitle}</small>
              </div>
            </div>
          </div>

          <small className="login-footer">{t.loginFooter}</small>
        </section>

        <section className="login-form-panel">
          <div className="login-form-heading">
            <p className="login-eyebrow">{t.welcomeEyebrow}</p>
            <h2>
              {authPage === "signup"
                ? t.createAccount
                : authPage === "forgot"
                ? t.resetPassword
                : t.loginTitle}
            </h2>
            <p>
              {authPage === "signup"
                ? t.signupDescription
                : authPage === "forgot"
                ? t.resetDescription
                : t.loginDescriptionForm}
            </p>
          </div>

          <div className="login-language">
            <label htmlFor="login-language">{t.language}</label>
            <select
              id="login-language"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              <option value="English">English</option>
              <option value="Kannada">ಕನ್ನಡ</option>
              <option value="Hindi">हिन्दी</option>
            </select>
          </div>

          {authMessage && (
            <div className="auth-message" role="status">
              {authMessage}
            </div>
          )}

          {authPage === "signup" ? (
            <form className="login-form" onSubmit={handleSignup}>
              <label htmlFor="signup-name">{t.fullName}</label>
              <input
                id="signup-name"
                type="text"
                placeholder={t.enterFullName}
                value={signupName}
                onChange={(event) => setSignupName(event.target.value)}
                autoComplete="name"
                required
              />

              <label htmlFor="signup-email">{t.emailOrId}</label>
              <input
                id="signup-email"
                type="email"
                placeholder="name@example.com"
                value={signupEmail}
                onChange={(event) => setSignupEmail(event.target.value)}
                autoComplete="email"
                required
              />

              <label htmlFor="signup-password">{t.password}</label>
              <input
                id="signup-password"
                type="password"
                placeholder={t.enterPassword}
                value={signupPassword}
                onChange={(event) => setSignupPassword(event.target.value)}
                autoComplete="new-password"
                minLength={6}
                required
              />

              <p className="password-hint">{t.passwordHint}</p>

              <label htmlFor="confirm-password">{t.confirmPassword}</label>
              <input
                id="confirm-password"
                type="password"
                placeholder={t.reenterPassword}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                required
              />

              <button className="login-submit" type="submit">
                {t.createAccount} <span>→</span>
              </button>

              <p className="auth-switch">
                {t.alreadyAccount}{" "}
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => {
                    setAuthPage("login");
                    setAuthMessage("");
                  }}
                >
                  {t.login}
                </button>
              </p>
            </form>
          ) : authPage === "forgot" ? (
            <form className="login-form" onSubmit={handleForgotPassword}>
              <label htmlFor="forgot-email">{t.emailOrId}</label>
              <input
                id="forgot-email"
                type="email"
                placeholder="name@example.com"
                value={loginId}
                onChange={(event) => setLoginId(event.target.value)}
                autoComplete="email"
                required
              />

              <button className="login-submit" type="submit">
                {t.requestReset} <span>→</span>
              </button>

              <p className="auth-switch">
                {t.rememberPassword}{" "}
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => {
                    setAuthPage("login");
                    setAuthMessage("");
                  }}
                >
                  {t.login}
                </button>
              </p>
            </form>
          ) : (
            <form className="login-form" onSubmit={handleLogin}>
              <label htmlFor="login-role">{t.loginAs}</label>
              <select
                id="login-role"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              >
                {roles.map((key) => (
                  <option key={key} value={key}>
                    {t[key]}
                  </option>
                ))}
              </select>

              <label htmlFor="login-id">{t.emailOrId}</label>
              <input
                id="login-id"
                type="email"
                placeholder="name@example.com"
                value={loginId}
                onChange={(event) => setLoginId(event.target.value)}
                autoComplete="username"
                required
              />

              <label htmlFor="login-password">{t.password}</label>
              <input
                id="login-password"
                type="password"
                placeholder={t.enterPassword}
                value={loginPassword}
                onChange={(event) => setLoginPassword(event.target.value)}
                autoComplete="current-password"
                minLength={6}
                required
              />

              <div className="auth-links-row">
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => {
                    setAuthPage("forgot");
                    setAuthMessage("");
                  }}
                >
                  {t.forgotPassword}
                </button>
              </div>

              <button className="login-submit" type="submit">
                {t.login} <span>→</span>
              </button>

              <p className="auth-switch">
                {t.dontHaveAccount}{" "}
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => {
                    setAuthPage("signup");
                    setAuthMessage("");
                  }}
                >
                  {t.signUp}
                </button>
              </p>
            </form>
          )}
        </section>
      </main>
    );
  }

  const roleName = t[role] || t.admin;
  const modeName =
    mode === "kitchen"
      ? t.kitchen
      : mode === "donation"
      ? t.donationRole
      : mode === "admin"
      ? t.admin
      : t.student;

  function renderOptOut() {
    return (
      <section className="panel form-panel">
        <span className="eyebrow">{t.studentMealManagement}</span>
        <h2>{t.optTitle}</h2>
        <p className="muted">{t.optDesc}</p>

        {optedOut ? (
          <div className="success-box">✓ {t.success}</div>
        ) : (
          <div className="form-body">
            <label>{t.meal}</label>
            <select
              value={meal}
              onChange={(event) => setMeal(event.target.value)}
            >
              <option value="breakfast">{t.breakfast}</option>
              <option value="lunch">{t.lunch}</option>
              <option value="dinner">{t.dinner}</option>
            </select>

            <p className="cutoff">{t.cutoff}</p>
            <button className="primary-btn" onClick={submitOptOut}>
              {t.submit}
            </button>
          </div>
        )}
      </section>
    );
  }

  function renderNGOs() {
    return (
      <section className="panel">
        <span className="eyebrow">{t.sustainableRedistribution}</span>
        <h2>{t.match}</h2>
        <p className="muted">{t.samplePartners}</p>

        <div className="ngo-grid">
          {sampleNGOs.map((ngo) => (
            <div className="ngo-card" key={ngo.name}>
              <span className="ngo-icon">🤝</span>
              <h3>{ngo.name}</h3>
              <p>📍 {ngo.distance}</p>
              <p>
                🍱 {t.capacity}: {ngo.capacity}
              </p>
              <p>
                🕒 {t.pickup}: {ngo.time}
              </p>
              <button
                className="secondary-btn"
                onClick={() => alert(t.pickupRecorded)}
              >
                {t.requestPickup}
              </button>
            </div>
          ))}
        </div>
      </section>
    );
  }

  function renderImpact() {
    return (
      <section className="panel">
        <span className="eyebrow">{t.sustainabilityReport}</span>
        <h2>{t.impactTitle}</h2>

        <div className="metric-grid impact-grid">
          <Metric title={t.kgSaved} value="125" unit="kg" icon="♻️" />
          <Metric
            title={t.donated}
            value="850"
            unit={t.mealsUnit}
            icon="🍱"
          />
          <Metric
            title={t.emissions}
            value="210"
            unit="kg CO₂"
            icon="🌍"
          />
        </div>

        <p className="muted">{t.sampleImpact}</p>
      </section>
    );
  }

  function renderDashboard() {
    return (
      <>
        <div className="metric-grid">
          <Metric title={t.demand} value="420" unit={t.mealsUnit} icon="👥" />
          <Metric title={t.planned} value="500" unit={t.mealsUnit} icon="🍽️" />
          <Metric
            title={t.surplusFood}
            value="80"
            unit={t.mealsUnit}
            icon="♻️"
          />
          <Metric title={t.meals} value="120" unit={t.mealsUnit} icon="💚" />
        </div>

        <div className="content-grid">
          <section className="panel forecast-panel">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">{t.aiForecast}</span>
                <h2>{t.mealForecast}</h2>
              </div>
              <span className="pill green">{t.demoPrediction}</span>
            </div>

            <div className="forecast-numbers">
              <div>
                <small>{t.plannedLabel}</small>
                <strong>500</strong>
                <span>{t.mealsUnit}</span>
              </div>
              <div>
                <small>{t.predictedLabel}</small>
                <strong>420</strong>
                <span>{t.mealsUnit}</span>
              </div>
            </div>

            <div className="progress-track">
              <div className="progress-fill" style={{ width: "84%" }} />
            </div>

            <p className="muted">{t.expectedConsumption}</p>

            <div className="cook-less">
              <span className="cook-icon">🌱</span>
              <div>
                <small>{t.cookLess}</small>
                <strong>{t.cookLessText}</strong>
              </div>
              <span className="pill green">{t.wasteReduction}</span>
            </div>
          </section>

          <section className="panel batch-panel">
            <span className="eyebrow">{t.serviceAlert}</span>
            <h2>{t.secondBatch}</h2>
            <p className="muted">{t.checkDemand}</p>

            <div className="batch-buttons">
              <button
                className="primary-btn"
                onClick={() => setSecondBatch(true)}
              >
                {t.yes}
              </button>
              <button
                className="secondary-btn"
                onClick={() => setSecondBatch(false)}
              >
                {t.no}
              </button>
            </div>

            <div
              className={`alert-box ${
                secondBatch ? "alert-orange" : "alert-green"
              }`}
            >
              {secondBatch
                ? t.secondBatchRequired
                : t.secondBatchNotRequired}
            </div>
          </section>
        </div>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">{t.quickActions}</span>
              <h2>{t.manageMeals}</h2>
            </div>
          </div>

          <div className="quick-grid">
            {rolePages[role]?.includes("optOut") && (
              <QuickAction
                icon="📝"
                title={t.optOut}
                desc={t.recordSkippedMeals}
                onClick={() => setPage("optOut")}
              />
            )}
            {rolePages[role]?.includes("surplus") && (
              <QuickAction
                icon="♻️"
                title={t.surplus}
                desc={t.recordRemainingFood}
                onClick={() => setPage("surplus")}
              />
            )}
            {rolePages[role]?.includes("safety") && (
              <QuickAction
                icon="🛡️"
                title={t.safety}
                desc={t.checkFoodSafety}
                onClick={() => setPage("safety")}
              />
            )}
            {rolePages[role]?.includes("ngo") && (
              <QuickAction
                icon="🤝"
                title={t.ngo}
                desc={t.findDonationPartners}
                onClick={() => setPage("ngo")}
              />
            )}
          </div>
        </section>
      </>
    );
  }

  function renderSurplus() {
    return (
      <section className="panel form-panel">
        <span className="eyebrow">{t.foodRedistribution}</span>
        <h2>{t.surplusTitle}</h2>
        <p className="muted">{t.surplusDescription}</p>

        <div className="form-body">
          <label>{t.quantity}</label>
          <input
            type="number"
            min="0"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            placeholder={t.enterQuantity}
          />

          <label>{t.foodType}</label>
          <select
            value={foodType}
            onChange={(event) => setFoodType(event.target.value)}
          >
            <option value="rice">{t.rice}</option>
            <option value="chapati">{t.chapati}</option>
            <option value="vegetables">{t.vegetables}</option>
            <option value="dal">{t.dal}</option>
            <option value="other">{t.other}</option>
          </select>

          <label>{t.time}</label>
          <input
            type="datetime-local"
            value={preparedTime}
            onChange={(event) => setPreparedTime(event.target.value)}
          />

          <label>{t.temperature}</label>
          <input
            type="number"
            value={temperature}
            onChange={(event) => setTemperature(event.target.value)}
            placeholder={t.enterTemperature}
          />

          <button className="primary-btn" onClick={checkSafety}>
            {t.check}
          </button>

          {safetyResult && (
            <div
              className={
                safetyResult === "safe" ? "success-box" : "warning-box"
              }
            >
              {safetyResult === "safe" ? `✓ ${t.safe}` : `! ${t.unsafe}`}
            </div>
          )}

          <button className="secondary-btn" onClick={logSurplus}>
            {t.log}
          </button>

          {logged && <div className="success-box">{t.recordedForReview}</div>}
        </div>
      </section>
    );
  }

  function renderSafety() {
    return (
      <section className="panel form-panel">
        <span className="eyebrow">{t.foodSafety}</span>
        <h2>{t.safety}</h2>
        <p className="muted">{t.safetyDescription}</p>

        <div className="safety-list">
          <div>
            <span>✓</span>
            <div>
              <strong>{t.batchDetails}</strong>
              <p>{t.batchDetailsDescription}</p>
            </div>
          </div>
          <div>
            <span>✓</span>
            <div>
              <strong>{t.temperatureCheck}</strong>
              <p>{t.temperatureDescription}</p>
            </div>
          </div>
          <div>
            <span>!</span>
            <div>
              <strong>{t.staffVerification}</strong>
              <p>{t.staffVerificationDescription}</p>
            </div>
          </div>
        </div>

        <button className="primary-btn" onClick={handleVerify}>
          {t.verified}
        </button>

        {verified && <div className="success-box">✓ {t.verifiedDemo}</div>}
      </section>
    );
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <img src="/logo.png" alt={t.brand} className="brand-icon" />
          <span>
            <strong>{t.brand}</strong>
            <small>{t.tagline}</small>
          </span>
        </div>

        <div className="top-actions">
          <span className="api-status">
            <span className="status-dot" />
            {t[apiStatus]}
          </span>
          <span className="role-label">{roleName}</span>
          <button className="language-btn" onClick={handleLogout}>
            {t.logout}
          </button>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <div className="side-heading">
            <span>
              {role === "student"
                ? "🎓"
                : role === "donationRole"
                ? "🤝"
                : role === "admin"
                ? "🛠️"
                : "🍲"}
            </span>
            <div>
              <strong>{roleName}</strong>
              <small>{t.management}</small>
            </div>
          </div>

          <nav>
            {navItems.map(([key, label]) => (
              <button
                key={key}
                className={`nav-item ${page === key ? "active" : ""}`}
                onClick={() => setPage(key)}
              >
                {label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="main-content">
          <div className="page-heading">
            <div>
              <span className="eyebrow">
                {t.brand} / {modeName}
              </span>
              <h1>{pageTitles[page] || t.dashboard}</h1>
              <p>{t.pageDescription}</p>
            </div>

            <span className="date-label">
              {new Date().toLocaleDateString(dateLocale, {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>

          {page === "dashboard" && renderDashboard()}
          {page === "optOut" && renderOptOut()}
          {page === "surplus" && renderSurplus()}
          {page === "safety" && renderSafety()}
          {page === "ngo" && renderNGOs()}
          {page === "impact" && renderImpact()}
        </main>
      </div>
    </div>
  );
}