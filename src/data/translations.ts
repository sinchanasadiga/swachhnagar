import { IssueCategory, IssueStatus, LanguageCode } from '../types';

export interface TranslationBundle {
  brandName: string;
  brandTagline: string;
  nav: {
    home: string;
    issues: string;
    map: string;
    report: string;
    analytics: string;
    dashboard: string;
    admin: string;
    login: string;
    register: string;
    logout: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaReport: string;
    ctaExplore: string;
    ctaLogin: string;
  };
  stats: {
    totalReported: string;
    inProgress: string;
    resolved: string;
    pending: string;
  };
  sections: {
    howItWorks: string;
    recentComplaints: string;
    viewAllIssues: string;
  };
  statuses: Record<IssueStatus, string>;
  categories: Record<IssueCategory, string>;
  common: {
    searchPlaceholder: string;
    allCategories: string;
    allStatuses: string;
    upvote: string;
    upvoted: string;
    comments: string;
    viewDetails: string;
    submit: string;
    cancel: string;
    loading: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    brandName: 'Swachh Nagar',
    brandTagline: 'Civic Issue Reporting & Tracking',
    nav: {
      home: 'Home',
      issues: 'Issues',
      map: 'Live Map',
      report: 'Report Issue',
      analytics: 'Analytics',
      dashboard: 'My Dashboard',
      admin: 'Admin Console',
      login: 'Login',
      register: 'Register',
      logout: 'Logout',
    },
    hero: {
      badge: 'Citizen-First Municipal Transparency',
      title: 'Report local civic issues. Track every resolution.',
      subtitle:
        'Swachh Nagar connects residents directly with municipal departments to document sanitation, road, water, and lighting issues with transparent status tracking.',
      ctaReport: 'Report an Issue',
      ctaExplore: 'Explore Public Issues',
      ctaLogin: 'Citizen / Admin Login',
    },
    stats: {
      totalReported: 'Total Reported',
      inProgress: 'In Progress',
      resolved: 'Resolved Issues',
      pending: 'Pending Review',
    },
    sections: {
      howItWorks: 'How Swachh Nagar Works',
      recentComplaints: 'Recent Civic Complaints',
      viewAllIssues: 'View All Issues',
    },
    statuses: {
      Reported: 'Reported',
      'In Progress': 'In Progress',
      Resolved: 'Resolved',
    },
    categories: {
      'Garbage Collection': 'Garbage Collection',
      'Road Damage': 'Road Damage',
      'Drainage Problems': 'Drainage Problems',
      'Water Supply': 'Water Supply',
      Streetlights: 'Streetlights',
      'Public Sanitation': 'Public Sanitation',
      'Other Issues': 'Other Issues',
    },
    common: {
      searchPlaceholder: 'Search complaints by title, locality, or ID...',
      allCategories: 'All Categories',
      allStatuses: 'All Statuses',
      upvote: 'Upvote',
      upvoted: 'Upvoted',
      comments: 'Comments',
      viewDetails: 'View Details',
      submit: 'Submit Complaint',
      cancel: 'Cancel',
      loading: 'Loading...',
    },
  },
  hi: {
    brandName: 'स्वच्छ नगर',
    brandTagline: 'नागरिक समस्या रिपोर्टिंग मंच',
    nav: {
      home: 'होम',
      issues: 'शिकायतें',
      map: 'लाइव मैप',
      report: 'शिकायत दर्ज करें',
      analytics: 'विश्लेषण',
      dashboard: 'मेरा डैशबोर्ड',
      admin: 'प्रशासन पैनल',
      login: 'लॉगिन',
      register: 'पंजीकरण',
      logout: 'लॉगआउट',
    },
    hero: {
      badge: 'नागरिक-प्रथम नगरपालिका पारदर्शिता',
      title: 'अपने क्षेत्र की समस्या रिपोर्ट करें। समाधान तक ट्रैक करें।',
      subtitle:
        'स्वच्छ नगर नागरिकों को स्वच्छता, सड़क, जल आपूर्ति और स्ट्रीटलाइट जैसी समस्याओं को सीधे नगर निगम विभागों तक पहुँचाने में मदद करता है।',
      ctaReport: 'शिकायत दर्ज करें',
      ctaExplore: 'सभी शिकायतें देखें',
      ctaLogin: 'लॉगिन करें',
    },
    stats: {
      totalReported: 'कुल शिकायतें',
      inProgress: 'प्रगति पर',
      resolved: 'समाधान हो चुका',
      pending: 'लंबित शिकायतें',
    },
    sections: {
      howItWorks: 'स्वच्छ नगर कैसे काम करता है',
      recentComplaints: 'हाल की नागरिक शिकायतें',
      viewAllIssues: 'सभी शिकायतें देखें',
    },
    statuses: {
      Reported: 'दर्ज की गई',
      'In Progress': 'प्रगति पर',
      Resolved: 'हल हो गई',
    },
    categories: {
      'Garbage Collection': 'कचरा संग्रहण',
      'Road Damage': 'सड़क क्षति',
      'Drainage Problems': 'जल निकासी समस्या',
      'Water Supply': 'जल आपूर्ति',
      Streetlights: 'स्ट्रीटलाइट्स',
      'Public Sanitation': 'सार्वजनिक स्वच्छता',
      'Other Issues': 'अन्य समस्याएँ',
    },
    common: {
      searchPlaceholder: 'शीर्षक, क्षेत्र या आईडी से खोजें...',
      allCategories: 'सभी श्रेणियाँ',
      allStatuses: 'सभी स्थितियाँ',
      upvote: 'समर्थन करें',
      upvoted: 'समर्थित',
      comments: 'टिप्पणियाँ',
      viewDetails: 'विवरण देखें',
      submit: 'शिकायत सबमिट करें',
      cancel: 'रद्द करें',
      loading: 'लोड हो रहा है...',
    },
  },
  bn: {
    brandName: 'স্বচ্ছ নগর',
    brandTagline: 'নাগরিক সমস্যা প্রতিবেদন প্ল্যাটফর্ম',
    nav: {
      home: 'হোম',
      issues: 'অভিযোগসমূহ',
      map: 'লাইভ ম্যাপ',
      report: 'অভিযোগ জানান',
      analytics: 'বিশ্লেষণ',
      dashboard: 'আমার ড্যাশবোর্ড',
      admin: 'প্রশাসক প্যানেল',
      login: 'লগইন',
      register: 'নিবন্ধন',
      logout: 'লগআউট',
    },
    hero: {
      badge: 'নাগরিক-প্রথম পৌর স্বচ্ছতা',
      title: 'আপনার এলাকার সমস্যা জানান। প্রতিটি সমাধান ট্র্যাক করুন।',
      subtitle:
        'স্বচ্ছ নগর নাগরিকদের পরিচ্ছন্নতা, রাস্তা, জল সরবরাহ ও স্ট্রিটলাইট সংক্রান্ত সমস্যাগুলি সরাসরি পৌর কর্তৃপক্ষের কাছে পৌঁছে দিতে সাহায্য করে।',
      ctaReport: 'সমস্যা রিপোর্ট করুন',
      ctaExplore: 'অভিযোগ দেখুন',
      ctaLogin: 'লগইন করুন',
    },
    stats: {
      totalReported: 'মোট অভিযোগ',
      inProgress: 'চলমান',
      resolved: 'সমাধান হয়েছে',
      pending: 'অপেক্ষমান',
    },
    sections: {
      howItWorks: 'স্বচ্ছ নগর কীভাবে কাজ করে',
      recentComplaints: 'সাম্প্রতিক নাগরিক অভিযোগ',
      viewAllIssues: 'সব অভিযোগ দেখুন',
    },
    statuses: {
      Reported: 'নথিভুক্ত',
      'In Progress': 'চলমান',
      Resolved: 'সমাধান হয়েছে',
    },
    categories: {
      'Garbage Collection': 'আবর্জনা সংগ্রহ',
      'Road Damage': 'রাস্তার ক্ষতি',
      'Drainage Problems': 'নর্দমা ও জল নিষ্কাশন',
      'Water Supply': 'জল সরবরাহ',
      Streetlights: 'রাস্তার আলো',
      'Public Sanitation': 'জনস্বাস্থ্য ও পরিচ্ছন্নতা',
      'Other Issues': 'অন্যান্য সমস্যা',
    },
    common: {
      searchPlaceholder: 'শিরোনাম, এলাকা বা আইডি দিয়ে খুঁজুন...',
      allCategories: 'সব বিভাগ',
      allStatuses: 'সব অবস্থা',
      upvote: 'সমর্থন দিন',
      upvoted: 'সমর্থিত',
      comments: 'মন্তব্য',
      viewDetails: 'বিস্তারিত দেখুন',
      submit: 'অভিযোগ জমা দিন',
      cancel: 'বাতিল করুন',
      loading: 'লোড হচ্ছে...',
    },
  },
};

export const LANGUAGE_OPTIONS: { code: LanguageCode; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'bn', label: 'বাংলা' },
];
