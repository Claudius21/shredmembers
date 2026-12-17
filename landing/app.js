// shredMembers web checkout

// ─── i18n ────────────────────────────────────────────────
var TRANSLATIONS = {
  de: {
    title: 'shredMembers Pro',
    subtitle: 'Voller Zugriff auf alle Trainingspläne, Progress-Tracking und Premium-Features.',
    emailLabel: 'E-Mail-Adresse',
    emailPlaceholder: 'deine@email.com',
    signIn: 'Anmelden',
    passwordPlaceholder: 'Passwort',
    forgotPassword: 'Passwort vergessen?',
    noAccount: 'Noch kein Konto?',
    signUp: 'Registrieren',
    hasAccount: 'Bereits ein Konto?',
    signupConfirm: 'Registrierung erfolgreich! Bitte bestätige deine E-Mail-Adresse über den Link in der Mail und melde dich danach hier an.',
    passwordShort: 'Das Passwort muss mindestens 6 Zeichen lang sein.',
    wrongCredentials: 'E-Mail oder Passwort ist falsch.',
    invalidEmail: 'Bitte gib eine gültige E-Mail-Adresse ein.',
    loadError: 'Fehler beim Laden: ',
    signupError: 'Registrierung momentan nicht möglich. Bitte versuche es in wenigen Minuten erneut oder nutze eine bereits registrierte E-Mail-Adresse.',
    loggedInAs: 'Angemeldet als',
    monthly: 'Monatlich',
    monthlyPeriod: 'pro Monat',
    yearly: 'Jährlich',
    yearlyPeriod: 'pro Jahr · 30% günstiger',
    upgrade: 'Jetzt upgraden',
    trialDays: (d) => `Dein kostenloser Test läuft noch ${d} Tag${d !== 1 ? 'e' : ''}.`,
    trialLink: (d) => `Noch ${d} Tag${d !== 1 ? 'e' : ''} kostenlos testen`,
    otherEmail: 'Andere E-Mail verwenden',
    openApp: 'WebApp öffnen',
    startFreeMsg: 'Starte jetzt deine 30-tägige kostenlose Testphase. Lade die App herunter oder öffne sie direkt.',
    manageSubscription: 'Abo verwalten',
    alreadyActive: 'Du hast bereits ein aktives Abonnement. Öffne die App, um Premium zu nutzen.',
    alreadyActiveBtn: 'Bereits aktiv',
    appStore: 'Im App Store herunterladen',
    playStore: 'Bei Google Play herunterladen',
    linkPlayStore: 'Weiter zu Google Play',
    linkAppStore: 'Weiter zu App Store',
    loading: 'Bitte warten',
    footerHome: 'Startseite',
    footerWebApp: 'WebApp',
    footerBilling: 'Abo',
    footerPrivacy: 'Datenschutz',
    footerTerms: 'Nutzungsbedingungen',
    footerDeleteAccount: 'Konto löschen',
    footerContact: 'Kontakt',
  },
  en: {
    title: 'shredMembers Pro',
    subtitle: 'Full access to all training plans, progress tracking and premium features.',
    emailLabel: 'Email address',
    emailPlaceholder: 'your@email.com',
    signIn: 'Sign in',
    passwordPlaceholder: 'Password',
    forgotPassword: 'Forgot password?',
    noAccount: "Don't have an account?",
    signUp: 'Sign up',
    hasAccount: 'Already have an account?',
    signupConfirm: 'Registration successful! Please confirm your email address via the link in the email, then sign in here.',
    passwordShort: 'Password must be at least 6 characters.',
    wrongCredentials: 'Incorrect email or password.',
    invalidEmail: 'Please enter a valid email address.',
    loadError: 'Loading error: ',
    signupError: 'Registration currently unavailable. Please try again in a few minutes or use an already registered email address.',
    loggedInAs: 'Logged in as',
    monthly: 'Monthly',
    monthlyPeriod: 'per month',
    yearly: 'Yearly',
    yearlyPeriod: 'per year · 30% cheaper',
    upgrade: 'Upgrade now',
    trialDays: (d) => `Your free trial has ${d} day${d !== 1 ? 's' : ''} remaining.`,
    trialLink: (d) => `Try free for ${d} more day${d !== 1 ? 's' : ''}`,
    otherEmail: 'Use a different email',
    openApp: 'Open app',
    startFreeMsg: 'Start your 30-day free trial now. Download the app or open it directly.',
    manageSubscription: 'Manage subscription',
    alreadyActive: 'You already have an active subscription. Open the app to use Premium.',
    alreadyActiveBtn: 'Already active',
    appStore: 'Download on the App Store',
    playStore: 'Get it on Google Play',
    linkPlayStore: 'Continue to Google Play',
    linkAppStore: 'Continue to App Store',
    loading: 'Please wait',
    footerHome: 'Home',
    footerWebApp: 'Web app',
    footerBilling: 'Subscription',
    footerPrivacy: 'Privacy',
    footerTerms: 'Terms of Service',
    footerDeleteAccount: 'Delete account',
    footerContact: 'Contact',
  },
  fr: {
    title: 'shredMembers Pro',
    subtitle: 'Accès complet à tous les plans d\'entraînement, suivi des progrès et fonctionnalités premium.',
    emailLabel: 'Adresse e-mail',
    emailPlaceholder: 'ton@email.com',
    signIn: 'Se connecter',
    passwordPlaceholder: 'Mot de passe',
    forgotPassword: 'Mot de passe oublié ?',
    noAccount: 'Pas encore de compte ?',
    signUp: "S'inscrire",
    hasAccount: 'Déjà un compte ?',
    signupConfirm: 'Inscription réussie ! Confirme ton adresse e-mail via le lien dans le mail, puis connecte-toi ici.',
    passwordShort: 'Le mot de passe doit contenir au moins 6 caractères.',
    wrongCredentials: 'E-mail ou mot de passe incorrect.',
    invalidEmail: 'Veuillez entrer une adresse e-mail valide.',
    loadError: 'Erreur de chargement: ',
    signupError: 'Inscription momentanément indisponible. Veuillez réessayer dans quelques minutes ou utiliser une adresse déjà enregistrée.',
    loggedInAs: 'Connecté en tant que',
    monthly: 'Mensuel',
    monthlyPeriod: 'par mois',
    yearly: 'Annuel',
    yearlyPeriod: 'par an · 30% moins cher',
    upgrade: 'Passer à Pro',
    trialDays: (d) => `Il reste ${d} jour${d !== 1 ? 's' : ''} à ton essai gratuit.`,
    trialLink: (d) => `Encore ${d} jour${d !== 1 ? 's' : ''} d'essai gratuit`,
    otherEmail: 'Utiliser un autre e-mail',
    openApp: "Ouvrir l'app",
    startFreeMsg: "Commence maintenant ton essai gratuit de 30 jours. Télécharge l'app ou ouvre-la directement.",
    manageSubscription: 'Gérer mon abonnement',
    alreadyActive: 'Tu as déjà un abonnement actif. Ouvre l\'app pour utiliser Premium.',
    alreadyActiveBtn: 'Déjà actif',
    appStore: 'Télécharger sur l\'App Store',
    playStore: 'Disponible sur Google Play',
    linkPlayStore: 'Continuer vers Google Play',
    linkAppStore: "Continuer vers l'App Store",
    loading: 'Veuillez patienter',
    footerHome: 'Accueil',
    footerWebApp: 'Application web',
    footerBilling: 'Abonnement',
    footerPrivacy: 'Confidentialité',
    footerTerms: 'Conditions d\'utilisation',
    footerDeleteAccount: 'Supprimer le compte',
    footerContact: 'Contact',
  },
  es: {
    title: 'shredMembers Pro',
    subtitle: 'Acceso completo a todos los planes de entrenamiento, seguimiento de progreso y funciones premium.',
    emailLabel: 'Dirección de correo electrónico',
    emailPlaceholder: 'tu@email.com',
    signIn: 'Iniciar sesión',
    passwordPlaceholder: 'Contraseña',
    forgotPassword: '¿Olvidaste tu contraseña?',
    noAccount: '¿No tienes cuenta?',
    signUp: 'Regístrate',
    hasAccount: '¿Ya tienes cuenta?',
    signupConfirm: '¡Registro exitoso! Confirma tu correo electrónico con el enlace del mail y luego inicia sesión aquí.',
    passwordShort: 'La contraseña debe tener al menos 6 caracteres.',
    wrongCredentials: 'Correo o contraseña incorrectos.',
    invalidEmail: 'Por favor, introduce una dirección de correo electrónico válida.',
    loadError: 'Error al cargar: ',
    signupError: 'El registro no está disponible en este momento. Inténtalo de nuevo en unos minutos o utiliza una dirección de correo electrónico ya registrada.',
    loggedInAs: 'Conectado como',
    monthly: 'Mensual',
    monthlyPeriod: 'por mes',
    yearly: 'Anual',
    yearlyPeriod: 'por año · 30% más barato',
    upgrade: 'Actualizar ahora',
    trialDays: (d) => `Tu prueba gratuita tiene ${d} día${d !== 1 ? 's' : ''} restante${d !== 1 ? 's' : ''}.`,
    trialLink: (d) => `Prueba gratis durante ${d} día${d !== 1 ? 's' : ''} más`,
    otherEmail: 'Usar otro correo electrónico',
    openApp: 'Abrir app',
    startFreeMsg: 'Comienza tu prueba gratuita de 30 días ahora. Descarga la app o ábrela directamente.',
    manageSubscription: 'Gestionar suscripción',
    alreadyActive: 'Ya tienes una suscripción activa. Abre la app para usar Premium.',
    alreadyActiveBtn: 'Ya activa',
    appStore: 'Descárgala en el App Store',
    playStore: 'Disponible en Google Play',
    linkPlayStore: 'Continuar a Google Play',
    linkAppStore: 'Continuar al App Store',
    loading: 'Por favor espera',
    footerHome: 'Inicio',
    footerWebApp: 'Aplicación web',
    footerBilling: 'Suscripción',
    footerPrivacy: 'Privacidad',
    footerTerms: 'Términos de servicio',
    footerDeleteAccount: 'Eliminar cuenta',
    footerContact: 'Contacto',
  },
  it: {
    title: 'shredMembers Pro',
    subtitle: 'Accesso completo a tutti i piani di allenamento, monitoraggio dei progressi e funzionalità premium.',
    emailLabel: 'Indirizzo e-mail',
    emailPlaceholder: 'tua@email.com',
    signIn: 'Accedi',
    passwordPlaceholder: 'Password',
    forgotPassword: 'Password dimenticata?',
    noAccount: 'Non hai un account?',
    signUp: 'Registrati',
    hasAccount: 'Hai già un account?',
    signupConfirm: 'Registrazione riuscita! Conferma il tuo indirizzo e-mail tramite il link nella mail, poi accedi qui.',
    passwordShort: 'La password deve contenere almeno 6 caratteri.',
    wrongCredentials: 'E-mail o password errati.',
    invalidEmail: 'Inserisci un indirizzo e-mail valido.',
    loadError: 'Errore di caricamento: ',
    signupError: 'Registrazione momentaneamente non disponibile. Riprova tra qualche minuto o usa un indirizzo già registrato.',
    loggedInAs: 'Connesso come',
    monthly: 'Mensile',
    monthlyPeriod: 'al mese',
    yearly: 'Annuale',
    yearlyPeriod: 'all\'anno · 30% di sconto',
    upgrade: 'Passa a Pro',
    trialDays: (d) => `Il tuo periodo di prova scade tra ${d} giorn${d !== 1 ? 'i' : 'o'}.`,
    trialLink: (d) => `Ancora ${d} giorn${d !== 1 ? 'i' : 'o'} di prova gratuita`,
    otherEmail: 'Usa un\'altra e-mail',
    openApp: "Apri l'app",
    startFreeMsg: "Inizia subito la tua prova gratuita di 30 giorni. Scarica l'app o aprila direttamente.",
    manageSubscription: 'Gestisci abbonamento',
    alreadyActive: 'Hai già un abbonamento attivo. Apri l\'app per utilizzare Premium.',
    alreadyActiveBtn: 'Già attivo',
    appStore: 'Scarica su App Store',
    playStore: 'Disponibile su Google Play',
    linkPlayStore: 'Continua su Google Play',
    linkAppStore: "Continua sull'App Store",
    loading: 'Attendere prego',
    footerHome: 'Home',
    footerWebApp: 'Web app',
    footerBilling: 'Abbonamento',
    footerPrivacy: 'Privacy',
    footerTerms: 'Termini di servizio',
    footerDeleteAccount: 'Elimina account',
    footerContact: 'Contatti',
  },
};

function getLang() {
  const saved = localStorage.getItem('shredmembers-lang');
  if (saved && TRANSLATIONS[saved]) return saved;
  const lang = (navigator.language || 'de').toLowerCase().substring(0, 2);
  return TRANSLATIONS[lang] ? lang : 'de';
}

function setLang(lang) {
  if (!TRANSLATIONS[lang]) return;
  localStorage.setItem('shredmembers-lang', lang);
  t = TRANSLATIONS[lang];
  applyTranslations();
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-switch button').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

var t = TRANSLATIONS[getLang()];

var SUPABASE_URL = 'https://xcgfzunpvremqdlamvbw.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhjZ2Z6dW5wdnJlbXFkbGFtdmJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2OTI4MTYsImV4cCI6MjA5NjI2ODgxNn0.AOI3_v-HJp2DpAd2uLv-4cvqUYKJ8wVMPQBqJFQ3mj4';

var supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

let selectedPrice = 'yearly';
let currentSession = null;
let signupMode = false;

const stepEmail = document.getElementById('step-email');
const checkoutSection = document.getElementById('step-plan');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const btnEmail = document.getElementById('btn-email');
const forgotLink = document.getElementById('link-forgot');
const forgotRow = document.getElementById('forgot-row');
const signupToggleText = document.getElementById('signup-toggle-text');
const signupToggleLink = document.getElementById('link-signup-toggle');
const msgEmail = document.getElementById('msg-email');
const btnLogout = document.getElementById('btn-logout');
const msgPlan = document.getElementById('msg-plan');
const storeLinks = document.getElementById('store-links');
const userEmailEl = document.getElementById('user-email');

function applyTranslations() {
  document.querySelector('h1').textContent = t.title;
  document.querySelector('.subtitle').textContent = t.subtitle;
  document.querySelector('label[for="email"]') && (document.querySelector('label[for="email"]').textContent = t.emailLabel);
  emailInput.placeholder = t.emailPlaceholder;
  passwordInput.placeholder = t.passwordPlaceholder;
  btnEmail.textContent = signupMode ? t.signUp : t.signIn;
  if (forgotLink) forgotLink.textContent = t.forgotPassword;
  if (signupToggleText) signupToggleText.textContent = signupMode ? t.hasAccount : t.noAccount;
  if (signupToggleLink) signupToggleLink.textContent = signupMode ? t.signIn : t.signUp;
  btnLogout.textContent = t.otherEmail;
  const iosLink = document.getElementById('ios-link');
  const androidLink = document.getElementById('android-link');
  if (iosLink) {
    const span = iosLink.querySelector('span');
    if (span) span.textContent = t.appStore;
    else iosLink.textContent = t.appStore;
  }
  if (androidLink) {
    const span = androidLink.querySelector('span');
    if (span) span.textContent = t.playStore;
    else androidLink.textContent = t.playStore;
  }
  const openApp = document.getElementById('btn-open-app');
  if (openApp) openApp.textContent = t.openApp;
  const linkPlayStore = document.getElementById('playstore-text');
  const linkAppStore = document.getElementById('appstore-text');
  if (linkPlayStore) linkPlayStore.textContent = t.linkPlayStore;
  if (linkAppStore) linkAppStore.textContent = t.linkAppStore;
  const footerLabels = {
    home: t.footerHome,
    webApp: t.footerWebApp,
    billing: t.footerBilling,
    privacy: t.footerPrivacy,
    terms: t.footerTerms,
    deleteAccount: t.footerDeleteAccount,
    contact: t.footerContact,
  };
  document.querySelectorAll('[data-footer-label]').forEach((link) => {
    link.textContent = footerLabels[link.dataset.footerLabel];
  });
}

var STORE_URLS = {
  playStore: '/store-android',
  appStore: '/store-ios',
};

async function init() {
  console.log('[WEB] init started');
  applyTranslations();
  document.querySelectorAll('.lang-switch button').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === getLang());
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
  const lps = document.getElementById('link-playstore');
  const las = document.getElementById('link-appstore');
  if (lps) lps.href = STORE_URLS.playStore;
  if (las) las.href = STORE_URLS.appStore;
  try {
    const { data, error } = await supabaseClient.auth.getSession();
    console.log('[WEB] session data:', data, 'error:', error);

    if (data?.session?.user) {
      currentSession = data.session;
      showPlanStep(data.session.user.email);
      return;
    }

    const hash = window.location.hash;
    if (hash && (hash.includes('access_token') || hash.includes('refresh_token'))) {
      console.log('[WEB] detected auth tokens in URL');
      const { data: exchangeData, error: exchangeError } = await supabaseClient.auth.getSession();
      if (exchangeError) throw exchangeError;
      if (exchangeData?.session?.user) {
        currentSession = exchangeData.session;
        showPlanStep(exchangeData.session.user.email);
        window.history.replaceState({}, document.title, window.location.pathname);
        return;
      }
    }

    stepEmail.classList.remove('hidden');
    checkoutSection.classList.add('hidden');
    btnEmail.addEventListener('click', submitAuth);
    if (signupToggleLink) {
      signupToggleLink.addEventListener('click', (e) => {
        e.preventDefault();
        signupMode = !signupMode;
        showMessage(msgEmail, '');
        if (forgotRow) forgotRow.style.display = signupMode ? 'none' : '';
        applyTranslations();
      });
    }
    [emailInput, passwordInput].forEach((input) => {
      input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') submitAuth();
      });
    });
    console.log('[WEB] login listeners attached');
  } catch (e) {
    console.error('[WEB] init error:', e);
    showMessage(msgEmail, t.loadError + e.message);
  }
}

function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function submitAuth() {
  if (signupMode) {
    signUp();
  } else {
    signIn();
  }
}

async function signUp() {
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  console.log('[WEB] signUp clicked for', email);

  if (!email || !isValidEmail(email)) {
    showMessage(msgEmail, t.invalidEmail);
    return;
  }
  if (password.length < 6) {
    showMessage(msgEmail, t.passwordShort);
    return;
  }

  setLoading(btnEmail, true);
  showMessage(msgEmail, '');

  const { data, error } = await supabaseClient.auth.signUp({ email, password });

  setLoading(btnEmail, false);

  if (error) {
    console.error('[WEB] signUp error:', error);
    showMessage(msgEmail, t.signupError);
    return;
  }

  if (data?.session) {
    currentSession = data.session;
    showPlanStep(data.session.user.email);
    return;
  }

  signupMode = false;
  if (forgotRow) forgotRow.style.display = '';
  applyTranslations();
  showMessage(msgEmail, t.signupConfirm, true);
}

async function signIn() {
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  console.log('[WEB] signIn clicked for', email);

  if (!email || !isValidEmail(email)) {
    showMessage(msgEmail, t.invalidEmail);
    return;
  }
  if (!password) {
    showMessage(msgEmail, t.wrongCredentials);
    return;
  }

  setLoading(btnEmail, true);
  showMessage(msgEmail, '');

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password,
  });

  setLoading(btnEmail, false);

  if (error || !data?.session) {
    console.error('[WEB] signInWithPassword error:', error);
    showMessage(msgEmail, t.wrongCredentials);
    return;
  }

  currentSession = data.session;
  showPlanStep(data.session.user.email);
}

async function checkTrialStatus() {
  const { data, error } = await supabaseClient
    .rpc('check_trial_status', { p_user_id: currentSession.user.id });

  if (error) {
    console.error('[WEB] trial status check error:', error);
    return null;
  }

  return data?.[0] ?? null;
}

async function showPlanStep(email) {
  console.log('[WEB] showing plan step for', email);
  stepEmail.classList.add('hidden');
  checkoutSection.classList.remove('hidden');
  userEmailEl.textContent = email;

  btnLogout.addEventListener('click', async () => {
    await supabaseClient.auth.signOut();
    window.location.reload();
  });

  const startFreeMsg = document.getElementById('start-free-msg');
  if (startFreeMsg) {
    startFreeMsg.textContent = t.startFreeMsg;
  }

  const openAppBtn = document.getElementById('btn-open-app');
  if (openAppBtn) {
    openAppBtn.addEventListener('click', (e) => {
      e.preventDefault();
      // Web App als primärer Einstieg (web-first Strategie)
      window.location.href = 'https://web.shredmember.app';
    });
  }

  const trialStatus = await checkTrialStatus();

  if (trialStatus?.subscription_status === 'active') {
    showMessage(msgPlan, t.alreadyActive, true);
    if (openAppBtn) openAppBtn.textContent = t.alreadyActiveBtn;
    return;
  }

  if (trialStatus?.subscription_status === 'trial') {
    const days = trialStatus.days_remaining;
    const trialInfo = document.getElementById('trial-info');
    if (trialInfo) {
      trialInfo.textContent = t.trialDays(days);
      trialInfo.style.display = 'block';
    }
  }
}

function setLoading(btn, loading) {
  btn.disabled = loading;
  if (loading) {
    btn.innerHTML = `<span class="spinner"></span>${t.loading}`;
  } else if (btn === btnEmail) {
    btn.textContent = signupMode ? t.signUp : t.signIn;
  }
}

function showMessage(el, text, isSuccess = false) {
  el.textContent = text;
  el.className = 'message' + (isSuccess ? ' success' : '');
}

init();
