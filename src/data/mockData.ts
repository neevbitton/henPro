export const chartData = [
  { hour: '00:00', visits: 45 },
  { hour: '01:00', visits: 32 },
  { hour: '02:00', visits: 28 },
  { hour: '03:00', visits: 25 },
  { hour: '04:00', visits: 30 },
  { hour: '05:00', visits: 42 },
  { hour: '06:00', visits: 65 },
  { hour: '07:00', visits: 88 },
  { hour: '08:00', visits: 125 },
  { hour: '09:00', visits: 156 },
  { hour: '10:00', visits: 142 },
  { hour: '11:00', visits: 138 },
  { hour: '12:00', visits: 168 },
  { hour: '13:00', visits: 155 },
  { hour: '14:00', visits: 148 },
  { hour: '15:00', visits: 162 },
  { hour: '16:00', visits: 145 },
  { hour: '17:00', visits: 132 },
  { hour: '18:00', visits: 118 },
  { hour: '19:00', visits: 95 },
  { hour: '20:00', visits: 78 },
  { hour: '21:00', visits: 65 },
  { hour: '22:00', visits: 58 },
  { hour: '23:00', visits: 52 }
];

export const topSearches = [
  { name: 'בנק הפועלים', value: '2,847 חיפושים', change: '+12.5%' },
  { name: ' בנק לאומי', value: '2,234 חיפושים', change: '+8.3%' },
  { name: 'בנק דיסקונט', value: '1,998 חיפושים', change: '+15.2%' },
  { name: 'קבוצת שטראוס', value: '1,756 חיפושים', change: '+5.7%' },
  { name: 'עזריאלי', value: '1,643 חיפושים', change: '+22.1%' },
  { name: ' אלרוב נדל"ן', value: '1,432 חיפושים', change: '-3.2%' },
  { name: 'בתי זיקוק - בזן ', value: '1,289 חיפושים', change: '+18.9%' },
  { name: ' איי.סי.אל גרופ', value: '1,156 חיפושים', change: '+4.1%' }
];

export const companyClicks = [
  { name: 'מזרחי טפחות', value: '5,234 ביקורים', change: '+8.2%' },
  { name: 'בנק דיסקונט', value: '4,891 ביקורים', change: '+12.1%' },
  { name: 'טבע', value: '4,567 ביקורים', change: '+6.8%' },
  { name: 'עזריאלי', value: '3,998 ביקורים', change: '+25.3%' },
  { name: 'בנק הפעולים', value: '3,756 ביקורים', change: '+4.9%' },
  { name: 'קבוצת שטראוס', value: '3,234 ביקורים', change: '-2.1%' },
  { name: 'אלרוב נדל"ן', value: '2,987 ביקורים', change: '+31.4%' },
  { name: 'ספיאנס אינטרנשיונל קורפוריישן', value: '2,678 ביקורים', change: '+7.3%' }
];

export const topUsers = [
  { name: 'שרה ג\'ונסון', value: '1,247 פעולות', change: 'ארגוני' },
  { name: 'מיכאל צ\'ן', value: '1,156 פעולות', change: 'מקצועי' },
  { name: 'אמילי דייוויס', value: '1,089 פעולות', change: 'ארגוני' },
  { name: 'דוד רודריגז', value: '987 פעולות', change: 'מקצועי' },
  { name: 'ליסה אנדרסון', value: '923 פעולות', change: 'ארגוני' },
  { name: 'ג\'יימס ווילסון', value: '876 פעולות', change: 'בסיסי' },
  { name: 'מריה גרסיה', value: '834 פעולות', change: 'מקצועי' },
  { name: 'רוברט טיילור', value: '789 פעולות', change: 'בסיסי' },
  { name: 'ג\'ניפר בראון', value: '743 פעולות', change: 'מקצועי' },
  { name: 'כריסטופר לי', value: '698 פעולות', change: 'בסיסי' }
];

export const suspiciousAlerts = [
  {
    id: '1',
    type: 'suspicious' as const,
    title: 'זוהה סריקת פרופילי משתמשים',
    description: 'המשתמש "john.doe@company.com" ביקר ב-157 פרופילי חברות ב-24 השעות האחרונות',
    timestamp: 'לפני שעתיים',
    severity: 'high' as const
  },
  {
    id: '2',
    type: 'unusual' as const,
    title: 'דפוס חיפוש חריג',
    description: 'חיפושים מרובים אחר חברות שהתפרקו מכתובת IP 192.168.1.45',
    timestamp: 'לפני 4 שעות',
    severity: 'medium' as const
  },
  {
    id: '3',
    type: 'security' as const,
    title: 'ניסיונות כניסה מהירים',
    description: 'לחשבון "admin@donations.com" היו 12 ניסיונות כניסה תוך 5 דקות',
    timestamp: 'לפני 6 שעות',
    severity: 'high' as const
  },
  {
    id: '4',
    type: 'suspicious' as const,
    title: 'פעילות ייצוא נתונים',
    description: 'ייצוא נתונים גדול התבקש על ידי המשתמש "analyst@firm.com"',
    timestamp: 'לפני 8 שעות',
    severity: 'low' as const
  }
];