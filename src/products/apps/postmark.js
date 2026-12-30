const postmark = {
  slug: 'postmark',
  name: 'POSTMARK',
  kind: 'App',
  category: 'Photo stamps',
  tagline: 'Turn your photos into stamps.',
  description:
    'POSTMARK turns photos into stamps and keeps them on your phone. Create stamps from photos you choose or take, add names, places, dates and captions, organize them into collections, and optionally back them up to your own Google Drive.',
  platforms: ['Android'],
  status: 'Unpublished',
  artwork: 'garden',
  symbol: 'stamp',
  ornament: 'camera',
  label: 'YOUR PHOTOS, MADE PERSONAL',
  featured: false,
  featuresTitle: 'Your photos.',
  featuresSubtitle: 'Made into something personal.',
  featuresDescription: 'Turn everyday photos into stamps, collections and keepsakes without sending them to us.',
  features: [
    {
      title: 'Make a stamp from a photo',
      description: 'Choose a photo from your phone or take one with your camera, then turn it into a stamp.',
    },
    {
      title: 'Add your own details',
      description: 'Add names, places, dates and captions to give each stamp its own story.',
    },
    {
      title: 'Build collections',
      description: 'Group stamps into collections and use photos as collection covers.',
    },
    {
      title: 'Keep work on your phone',
      description: 'Stamps, collections, drafts and settings stay in the app’s private storage on your phone.',
    },
    {
      title: 'Back up to your own Drive',
      description: 'Connect Google Drive when you want to back up stamps, collections, used photos and bookmarked templates.',
    },
    {
      title: 'Share the finished stamp',
      description: 'Send a finished picture to an app you choose, or save it to your gallery.',
    },
  ],
  privacyPolicyLastUpdated: 'December 12, 2026',
  privacyPolicyIntro: [
    'Privacy Policy for POSTMARK',
    'App: POSTMARK',
    'Developer: Craftline Interactive (“we”, “us”)',
    'Effective date: 12, December, 2026',
    'Contact: craftlineinteractive@gmail.com',
    'POSTMARK turns your photos into stamps and keeps them on your phone. We have no servers and no user accounts, so your photos and stamps are never sent to us. They leave your phone only when you back up to your own Google Drive or when you share a stamp.',
  ],
  privacyPolicy: [
    {
      title: 'Summary',
      items: [
        'You don’t create an account with us.',
        'The app has no ads, no analytics and no tracking.',
        'We don’t sell your data.',
        'Backup is optional and goes to your own Google Drive.',
        'Google Play handles all payments. We never see your card or bank details.',
      ],
    },
    {
      title: 'Information the app uses',
      items: [
        'Photos you choose or take — to make your stamps and collection covers. A copy is kept in the app’s private storage on your phone.',
        'The date a photo was taken — to suggest a date for the stamp. It stays on your phone with the stamp.',
        'Text you type, such as names, places, dates and captions — to show it on your stamps and collections. It stays on your phone.',
        'Stamps, collections, drafts and app settings — to run the app. They stay on your phone.',
        'Your Google account email address, only if you connect Google Drive — to show and use the account you chose for backups. It stays on your phone.',
        'Your Premium plan and when it was last checked — to unlock Premium, including when you are offline. It stays on your phone.',
      ],
      closingParagraphs: [
        'The app does not read your phone’s location or the location stored in your photos. The copy it makes of a photo leaves out the photo’s hidden details, such as GPS position and camera model. A place appears on a stamp only if you type it.',
      ],
    },
    {
      title: 'Permissions',
      items: [
        'Camera: to take a photo for a stamp. The app never records sound.',
        'Photos: on Android 13 and newer, POSTMARK does not ask for access to your photos. You choose a photo in your phone\'s own photo picker, and the app receives only that photo. On Android 12 and older, the app asks for access so that it can show your photos for you to choose from. You can refuse and still use your phone\'s own picker.',
        'Storage (older Android versions only): to read your photos and save stamps to your gallery.',
        'Internet: for Google Drive backup and Google Play purchases.',
      ],
      closingParagraphs: [
        'You can change these permissions at any time in your phone’s settings.',
      ],
    },
    {
      title: 'Google Drive backup',
      paragraphs: [
        'Backup is off until you connect Google Drive. When you connect, Google asks for your permission and tells the app your email address.',
      ],
      items: [
        'What the app can see: only the files POSTMARK itself created in your Drive (Google’s drive.file permission). It can’t see your other files.',
        'What is backed up: your stamps, your collections, the photos used in them and your bookmarked templates. They are saved in a folder called “POSTMARK Backups” in your Drive.',
        'What is not backed up: drafts, app settings and your Premium status.',
        'When: when you tap Back Up Now. If you turn on Automatic Backup, it also runs when you open the app and a backup is due. It may use mobile data.',
      ],
      closingParagraphs: [
        'Backups go directly from your phone to your Google Drive over an encrypted connection. We can’t access them.',
        'We use Google user data only to back up, list, restore and delete your POSTMARK backups. We don’t sell it, share it with anyone else, use it for advertising or use it to train AI models. POSTMARK’s use of information received from Google APIs follows the Google API Services User Data Policy (https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.',
      ],
    },
    {
      title: 'Premium purchases',
      paragraphs: [
        'Google Play processes payments under Google’s Privacy Policy (https://policies.google.com/privacy). The app asks Google Play which plan you have. Google also gives us order information, such as the order number, plan, price, date and country, so that we can manage sales and refunds. We don’t receive your full payment details.',
      ],
    },
    {
      title: 'When information leaves your phone',
      items: [
        'Google Drive, if you connect it, as described above.',
        'Google Play, for purchases. Depending on your phone’s settings, Google may also give us crash and performance reports that don’t identify you.',
        'Apps you share to, such as WhatsApp or Instagram. They receive the finished picture, and their own privacy policies apply.',
        'Your gallery app, if you save a stamp there. If that app syncs to a cloud service, the picture may be uploaded by it.',
        'Email to us, if you contact support. We receive your email address and what you write.',
      ],
      closingParagraphs: [
        'We may also disclose information we hold, such as support emails, if the law requires it.',
      ],
    },
    {
      title: 'How long information is kept and how to delete it',
      paragraphs: [
        'Your stamps stay on your phone until you delete them. You control all of it:',
      ],
      items: [
        'A stamp or collection: delete it in the app. Deleting a collection keeps its stamps under Unsorted. The app’s copy of a photo that nothing uses any more is removed automatically when you open the app later.',
        'Everything on your phone: uninstall the app, or clear its storage in your phone’s settings. Pictures you saved to your gallery stay there until you delete them.',
        'Backups: delete them in the app under Backup & Restore, or delete the “POSTMARK Backups” folder in your Google Drive. Uninstalling the app does not delete your backups.',
        'Google Drive access: disconnect in the app, which removes your email address from it. To withdraw the permission completely, remove POSTMARK from your Google Account connections (https://myaccount.google.com/connections).',
        'Support emails: we keep them only as long as we need them to help you and to meet legal duties. Ask us to delete them at any time.',
      ],
    },
    {
      title: 'Security',
      paragraphs: [
        'The app keeps your stamps in private storage that Android protects from other apps, and it uses encrypted connections to Google. We don’t add separate encryption on the phone, so please use a screen lock. No method of storage is completely secure.',
      ],
    },
    {
      title: 'Children',
      paragraphs: [
        'POSTMARK is not directed at children under 13, or under the age set by the law where they live. We don’t knowingly collect personal information from children. If you think a child has emailed us personal information, contact us and we will delete it.',
      ],
    },
    {
      title: 'Your rights',
      paragraphs: [
        'Depending on where you live, you may have the right to see, correct, delete or receive a copy of your personal information, to withdraw your consent, and to complain to a data protection authority. This includes rights under the GDPR in Europe and India’s Digital Personal Data Protection Act.',
        'Because your stamps are on your phone and in your own Google Drive, you can already see, change and delete them yourself. For anything we hold, such as support emails, write to craftlineinteractive@gmail.com. We will answer within 30 days.',
      ],
    },
    {
      title: 'Changes to this policy',
      paragraphs: [
        'If we change this policy, we will publish the new version on this page with a new effective date. If a change affects how your information is used in an important way, we will also tell you in the app before it applies.',
      ],
    },
    {
      title: 'Contact',
      paragraphs: [
        'Craftline Interactive',
        'craftlineinteractive@gmail.com',
      ],
    },
  ],
  termsOfUseLastUpdated: 'December 12, 2026',
  termsOfUseIntro: [
    'Terms of Use for POSTMARK',
    'App: POSTMARK',
    'Developer: Craftline Interactive (“we”, “us”)',
    'Effective date: 12, December, 2026',
    'Contact: craftlineinteractive@gmail.com',
    'These terms are an agreement between you and Craftline Interactive about using POSTMARK. By using the app, you accept them. If you don’t agree, please don’t use the app.',
  ],
  termsOfUse: [
    {
      title: 'Who can use the app',
      paragraphs: [
        'You must be at least 13 years old, or older if the law where you live requires it. If you are under 18, a parent or guardian must agree to these terms for you and approve any purchase.',
      ],
    },
    {
      title: 'What the app does',
      paragraphs: [
        'POSTMARK turns photos into decorative stamps, keeps them in collections on your phone, and lets you save, share and back them up. The stamps are decorative pictures. They are not real postage and can’t be used to send mail.',
      ],
    },
    {
      title: 'Your photos and stamps',
      paragraphs: [
        'Your photos, your text and the stamps you make stay yours. We don’t receive them and claim no rights in them.',
        'You may use the stamps you make for personal and commercial purposes, as long as you have the rights to the photos and text in them. You are responsible for what you create and share.',
      ],
    },
    {
      title: 'Fair use of the app',
      paragraphs: ['Please don’t use POSTMARK to:'],
      items: [
        'Break the law or other people’s rights, including copyright and privacy.',
        'Make fake postage, or pictures meant to deceive people.',
        'Create or share content that exploits or harms children, or that threatens or harasses others.',
        'Get around payment for Premium in the app we distribute.',
      ],
    },
    {
      title: 'Free version and Premium',
      paragraphs: [
        'The app is free to use. Pictures you save or share from the free version carry a “Made with POSTMARK” label and come in standard size (1080 pixels).',
        'POSTMARK Premium is an optional subscription. It adds the premium templates, frames, borders, layouts and photo filters, custom stamp sizes, high-quality stamp downloads (up to 3000 pixels), and saving and sharing without the label. The Premium page in the app shows what is included now.',
      ],
    },
    {
      title: 'Subscriptions and payment',
      items: [
        'Plans: weekly, monthly or yearly. The app shows the price in your currency before you buy.',
        'Payment: Google Play charges your Google Play account when you confirm the purchase. Premium unlocks when the payment is complete.',
        'Automatic renewal: your plan renews at the end of each week, month or year, at the price then in force, until you cancel.',
        'Changing plans: you can switch plans in the app. Google Play shows you when the new plan starts and what you pay.',
        'Price changes: if we change the price of your plan, Google Play tells you in advance and explains your choices.',
        'Using Premium offline: the app checks your plan with Google Play. Without internet, Premium keeps working for up to 7 days after the last check.',
      ],
    },
    {
      title: 'Cancelling',
      paragraphs: [
        'Cancel at any time in Google Play subscriptions: https://play.google.com/store/account/subscriptions.',
        'You keep Premium until the end of the period you have paid for, and you are not charged again. Uninstalling the app does not cancel your subscription.',
        'After Premium ends, you keep all your stamps, and stamps that already use premium parts keep them. You can’t add new premium parts, and saved and shared pictures return to the free size with the label.',
      ],
    },
    {
      title: 'Refunds',
      paragraphs: [
        'Google Play handles refunds under its refund policy: https://support.google.com/googleplay/answer/2479637.',
        'Cancelling normally doesn’t refund the current period. If something went wrong with a purchase, write to us and we will try to help. Nothing here limits refund rights you have by law.',
      ],
    },
    {
      title: 'Your stamps and backups are in your care',
      paragraphs: [
        'Your stamps are kept only on your phone unless you back them up. If you lose the phone, uninstall the app or clear its storage without a backup, we can’t recover them.',
        'Google Drive backup uses your own Google account and storage space. Restoring a backup replaces the collection on your phone. Please check from time to time that your backups are up to date.',
      ],
    },
    {
      title: 'Services from others',
      paragraphs: [
        'Google Play, Google Drive and the apps you share to have their own terms, and we don’t control them. Parts of POSTMARK may stop working if those services change or are unavailable.',
      ],
    },
    {
      title: 'Our rights and the open-source licence',
      paragraphs: [
        'The POSTMARK name and logo belong to us, and these terms don’t let you use them for your own products.',
        'The app’s source code is published under the GNU General Public License, version 3: https://www.gnu.org/licenses/gpl-3.0.html.',
        'Nothing in these terms limits the rights that licence gives you. Some parts of the app, such as fonts and libraries, belong to others and have their own licences.',
      ],
    },
    {
      title: 'Changes to the app',
      paragraphs: [
        'We may add, change or remove features. If we stop offering Premium, we will stop renewals, and any refund rights you have by law still apply.',
      ],
    },
    {
      title: 'No warranty',
      paragraphs: [
        'We work to keep the app reliable, but we provide it “as is” and “as available”. As far as the law allows, we don’t promise that it will always work, be free of errors or suit a particular purpose.',
      ],
    },
    {
      title: 'Limit of liability',
      paragraphs: [
        'As far as the law allows, we are not liable for indirect losses, or for lost photos, stamps, data or profits. Our total liability to you is limited to what you paid for POSTMARK in the 12 months before the claim.',
        'This does not limit liability that can’t be limited by law, or your rights as a consumer.',
      ],
    },
    {
      title: 'Ending your use',
      paragraphs: [
        'You can stop using the app at any time by uninstalling it. Cancel any subscription separately. If you seriously break these terms, we may end your right to use the version of the app we distribute.',
      ],
    },
    {
      title: 'Governing law',
      paragraphs: [
        'The laws of India apply to these terms, and the courts of Ahmedabad, India, decide disputes. If you are a consumer in another country, you keep the protection of that country’s mandatory laws and may be able to use its courts.',
      ],
    },
    {
      title: 'Changes to these terms',
      paragraphs: [
        'If we change these terms, we will publish the new version on this page with a new effective date. We will tell you in the app before an important change applies. If you keep using the app after that, you accept the new terms.',
      ],
    },
    {
      title: 'Contact',
      paragraphs: [
        'Craftline Interactive',
        'craftlineinteractive@gmail.com',
      ],
    },
  ],
}

export default postmark
