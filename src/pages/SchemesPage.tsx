import { FileText, ExternalLink, CheckCircle, Calendar, IndianRupee } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useTranslation } from '../utils/translations';
import type { LanguageCode } from '../types/database';

interface SchemesPageProps {
  language: LanguageCode;
}

interface Scheme {
  id: string;
  name: string;
  nameHi?: string;
  description: string;
  descriptionHi?: string;
  benefits: string[];
  benefitsHi?: string[];
  eligibility: string[];
  eligibilityHi?: string[];
  registrationUrl: string;
  category: 'insurance' | 'subsidy' | 'loan' | 'training';
  amount?: string;
  deadline?: string;
}

const schemes: Scheme[] = [
  {
    id: 'pmfby',
    name: 'PM Fasal Bima Yojana (PMFBY)',
    nameHi: 'प्रधानमंत्री फसल बीमा योजना',
    description: 'Crop insurance scheme to protect farmers from crop losses due to natural calamities',
    descriptionHi: 'प्राकृतिक आपदाओं से फसल नुकसान से किसानों को बचाने के लिए फसल बीमा योजना',
    benefits: [
      'Low premium rates for farmers',
      'Coverage for pre-sowing to post-harvest losses',
      'Protection against droughts, floods, pests',
      'Direct payment to bank account',
    ],
    benefitsHi: [
      'किसानों के लिए कम प्रीमियम दरें',
      'बुवाई से कटाई के बाद के नुकसान तक कवरेज',
      'सूखा, बाढ़, कीटों से सुरक्षा',
      'बैंक खाते में सीधा भुगतान',
    ],
    eligibility: [
      'Indian citizen farmer',
      'Age 18 years or above',
      'Aadhar linked with bank account',
      'Both loanee and non-loanee farmers eligible',
    ],
    eligibilityHi: [
      'भारतीय नागरिक किसान',
      '18 वर्ष या उससे अधिक आयु',
      'बैंक खाते से जुड़ा आधार',
      'ऋणी और गैर-ऋणी दोनों किसान पात्र',
    ],
    registrationUrl: 'https://pmfby.gov.in/',
    category: 'insurance',
    deadline: 'July 31, 2025 (Kharif) | Dec 31, 2025 (Rabi)',
  },
  {
    id: 'pmkisan',
    name: 'PM-KISAN Samman Nidhi',
    nameHi: 'प्रधानमंत्री किसान सम्मान निधि',
    description: 'Direct income support of ₹6,000 per year to small and marginal farmers',
    descriptionHi: 'छोटे और सीमांत किसानों को प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता',
    benefits: [
      '₹6,000 per year in 3 installments',
      'Direct bank transfer (DBT)',
      'No paperwork for renewal',
      'Financial stability for small farmers',
    ],
    benefitsHi: [
      '3 किस्तों में प्रति वर्ष ₹6,000',
      'सीधा बैंक ट्रांसफर (डीबीटी)',
      'नवीनीकरण के लिए कोई कागजी कार्रवाई नहीं',
      'छोटे किसानों के लिए वित्तीय स्थिरता',
    ],
    eligibility: [
      'Small and marginal farmers',
      'Landholding up to 2 hectares',
      'Aadhar card mandatory',
      'Bank account with linked mobile number',
    ],
    eligibilityHi: [
      'छोटे और सीमांत किसान',
      '2 हेक्टेयर तक की भूमि',
      'आधार कार्ड अनिवार्य',
      'लिंक्ड मोबाइल नंबर के साथ बैंक खाता',
    ],
    registrationUrl: 'https://pmkisan.gov.in/',
    category: 'subsidy',
    amount: '₹6,000/year',
  },
  {
    id: 'kcc',
    name: 'Kisan Credit Card (KCC)',
    nameHi: 'किसान क्रेडिट कार्ड',
    description: 'Affordable credit facility for farmers to meet agricultural expenses',
    descriptionHi: 'कृषि खर्चों को पूरा करने के लिए किसानों के लिए किफायती ऋण सुविधा',
    benefits: [
      'Low interest rate loans',
      'Flexible repayment options',
      'Coverage for crop cultivation and maintenance',
      'Insurance coverage included',
    ],
    benefitsHi: [
      'कम ब्याज दर पर ऋण',
      'लचीले पुनर्भुगतान विकल्प',
      'फसल की खेती और रखरखाव के लिए कवरेज',
      'बीमा कवरेज शामिल',
    ],
    eligibility: [
      'Farmers (owner/tenant)',
      'Valid land records',
      'Good credit history',
      'Aadhar and PAN card required',
    ],
    eligibilityHi: [
      'किसान (मालिक/किरायेदार)',
      'वैध भूमि रिकॉर्ड',
      'अच्छा क्रेडिट इतिहास',
      'आधार और पैन कार्ड आवश्यक',
    ],
    registrationUrl: 'https://www.india.gov.in/spotlight/kisan-credit-card-kcc',
    category: 'loan',
  },
  {
    id: 'pmksy',
    name: 'PM Krishi Sinchayee Yojana',
    nameHi: 'प्रधानमंत्री कृषि सिंचाई योजना',
    description: 'Irrigation support scheme to enhance water use efficiency in agriculture',
    descriptionHi: 'कृषि में जल उपयोग दक्षता बढ़ाने के लिए सिंचाई सहायता योजना',
    benefits: [
      'Subsidy on drip and sprinkler irrigation',
      'Per Drop More Crop initiative',
      'Watershed development support',
      'Reduces water wastage',
    ],
    benefitsHi: [
      'ड्रिप और स्प्रिंकलर सिंचाई पर सब्सिडी',
      'प्रति बूंद अधिक फसल पहल',
      'जलग्रहण विकास सहायता',
      'पानी की बर्बादी कम करता है',
    ],
    eligibility: [
      'All categories of farmers',
      'Land ownership documents',
      'Application through state agriculture department',
      'Priority to water-stressed areas',
    ],
    eligibilityHi: [
      'सभी श्रेणियों के किसान',
      'भूमि स्वामित्व दस्तावेज',
      'राज्य कृषि विभाग के माध्यम से आवेदन',
      'जल-तनावग्रस्त क्षेत्रों को प्राथमिकता',
    ],
    registrationUrl: 'https://pmksy.gov.in/',
    category: 'subsidy',
  },
  {
    id: 'soil',
    name: 'Soil Health Card Scheme',
    nameHi: 'मृदा स्वास्थ्य कार्ड योजना',
    description: 'Free soil testing and health cards with crop-wise fertilizer recommendations',
    descriptionHi: 'फसल-वार उर्वरक सिफारिशों के साथ मुफ्त मिट्टी परीक्षण और स्वास्थ्य कार्ड',
    benefits: [
      'Free soil testing every 2 years',
      'Customized fertilizer recommendations',
      'Reduces input costs',
      'Improves soil health and productivity',
    ],
    benefitsHi: [
      'हर 2 साल में मुफ्त मिट्टी परीक्षण',
      'अनुकूलित उर्वरक सिफारिशें',
      'इनपुट लागत कम करता है',
      'मिट्टी के स्वास्थ्य और उत्पादकता में सुधार',
    ],
    eligibility: [
      'All farmers with agricultural land',
      'Register through local agriculture office',
      'Free for all enrolled farmers',
      'Land records required',
    ],
    eligibilityHi: [
      'कृषि भूमि वाले सभी किसान',
      'स्थानीय कृषि कार्यालय के माध्यम से पंजीकरण',
      'सभी नामांकित किसानों के लिए मुफ्त',
      'भूमि रिकॉर्ड आवश्यक',
    ],
    registrationUrl: 'https://soilhealth.dac.gov.in/',
    category: 'training',
  },
  {
    id: 'paramparagat',
    name: 'Paramparagat Krishi Vikas Yojana',
    nameHi: 'परम्परागत कृषि विकास योजना',
    description: 'Support for organic farming with financial assistance up to ₹50,000 per hectare',
    descriptionHi: 'प्रति हेक्टेयर ₹50,000 तक की वित्तीय सहायता के साथ जैविक खेती का समर्थन',
    benefits: [
      'Financial assistance for organic farming',
      'Training on organic practices',
      'Certification support',
      'Market linkage for organic produce',
    ],
    benefitsHi: [
      'जैविक खेती के लिए वित्तीय सहायता',
      'जैविक प्रथाओं पर प्रशिक्षण',
      'प्रमाणन सहायता',
      'जैविक उत्पादों के लिए बाजार संबंध',
    ],
    eligibility: [
      'Farmers willing to adopt organic farming',
      'Form or join farmer groups (minimum 50 farmers)',
      'Commitment for 3 years',
      'Land should be chemical-free or in transition',
    ],
    eligibilityHi: [
      'जैविक खेती अपनाने के इच्छुक किसान',
      'किसान समूह बनाएं या शामिल हों (न्यूनतम 50 किसान)',
      '3 साल की प्रतिबद्धता',
      'भूमि रासायनिक-मुक्त या परिवर्तन में होनी चाहिए',
    ],
    registrationUrl: 'https://pgsindia-ncof.gov.in/',
    category: 'subsidy',
    amount: 'Up to ₹50,000/hectare',
  },
];

export function SchemesPage({ language }: SchemesPageProps) {
  const { t } = useTranslation(language);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'insurance':
        return 'bg-primary-100 text-primary-700';
      case 'subsidy':
        return 'bg-success-light text-success';
      case 'loan':
        return 'bg-warning-light text-warning';
      case 'training':
        return 'bg-secondary-100 text-secondary-700';
      default:
        return 'bg-neutral-100 text-neutral-700';
    }
  };

  const getCategoryName = (category: string) => {
    const names = {
      insurance: language === 'hi' ? 'बीमा' : 'Insurance',
      subsidy: language === 'hi' ? 'सब्सिडी' : 'Subsidy',
      loan: language === 'hi' ? 'ऋण' : 'Loan',
      training: language === 'hi' ? 'प्रशिक्षण' : 'Training',
    };
    return names[category as keyof typeof names] || category;
  };

  return (
    <div className="pb-20 px-4 pt-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-900 high-contrast-text mb-1">
          {language === 'hi' ? 'सरकारी योजनाएं' : 'Government Schemes'}
        </h1>
        <p className="text-neutral-600 text-sm">
          {language === 'hi'
            ? 'किसानों के लिए सरकारी योजनाओं और लाभों का पता लगाएं'
            : 'Explore government schemes and benefits for farmers'}
        </p>
      </div>

      <Card className="mb-4 bg-primary-50 border-primary-200">
        <div className="flex items-start gap-3">
          <FileText className="text-primary-600 flex-shrink-0" size={24} />
          <div>
            <p className="text-sm text-neutral-700">
              {language === 'hi'
                ? 'ये योजनाएं भारत सरकार द्वारा किसानों का समर्थन करने के लिए प्रदान की जाती हैं। अधिक जानकारी और पंजीकरण के लिए आधिकारिक वेबसाइटों पर जाएं।'
                : 'These schemes are provided by the Government of India to support farmers. Visit official websites for more information and registration.'}
            </p>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        {schemes.map((scheme) => (
          <Card key={scheme.id} className="border-l-4 border-primary-500">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex-1">
                <h3 className="font-bold text-neutral-900 text-lg mb-1">
                  {language === 'hi' && scheme.nameHi ? scheme.nameHi : scheme.name}
                </h3>
                <span className={`text-xs font-semibold px-2 py-1 rounded ${getCategoryColor(scheme.category)}`}>
                  {getCategoryName(scheme.category)}
                </span>
              </div>
            </div>

            <p className="text-sm text-neutral-700 mb-4">
              {language === 'hi' && scheme.descriptionHi ? scheme.descriptionHi : scheme.description}
            </p>

            {(scheme.amount || scheme.deadline) && (
              <div className="flex flex-wrap gap-3 mb-4">
                {scheme.amount && (
                  <div className="flex items-center gap-1 text-sm font-semibold text-success">
                    <IndianRupee size={16} />
                    <span>{scheme.amount}</span>
                  </div>
                )}
                {scheme.deadline && (
                  <div className="flex items-center gap-1 text-sm text-warning">
                    <Calendar size={16} />
                    <span>{scheme.deadline}</span>
                  </div>
                )}
              </div>
            )}

            <div className="mb-4">
              <p className="text-sm font-semibold text-neutral-900 mb-2">
                {language === 'hi' ? 'लाभ:' : 'Benefits:'}
              </p>
              <ul className="space-y-1">
                {(language === 'hi' && scheme.benefitsHi ? scheme.benefitsHi : scheme.benefits).map(
                  (benefit, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-neutral-700">
                      <CheckCircle className="text-success flex-shrink-0 mt-0.5" size={16} />
                      <span>{benefit}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="mb-4">
              <p className="text-sm font-semibold text-neutral-900 mb-2">
                {language === 'hi' ? 'पात्रता:' : 'Eligibility:'}
              </p>
              <ul className="space-y-1">
                {(language === 'hi' && scheme.eligibilityHi ? scheme.eligibilityHi : scheme.eligibility).map(
                  (criteria, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-neutral-700">
                      <CheckCircle className="text-primary-600 flex-shrink-0 mt-0.5" size={16} />
                      <span>{criteria}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            <Button
              variant="primary"
              fullWidth
              onClick={() => window.open(scheme.registrationUrl, '_blank')}
              className="flex items-center justify-center gap-2"
            >
              <span>{language === 'hi' ? 'अधिक जानें और पंजीकरण करें' : 'Learn More & Register'}</span>
              <ExternalLink size={16} />
            </Button>
          </Card>
        ))}
      </div>

      <Card className="mt-6 bg-neutral-100">
        <p className="text-xs text-neutral-600 text-center">
          {language === 'hi'
            ? 'अधिक योजनाओं के लिए Vikaspedia पर जाएं'
            : 'Visit Vikaspedia for more schemes'}
        </p>
        <Button
          variant="secondary"
          fullWidth
          size="sm"
          onClick={() => window.open('https://en.vikaspedia.in/viewcontent/schemesall/schemes-for-farmers', '_blank')}
          className="mt-2 flex items-center justify-center gap-2"
        >
          <span>Vikaspedia</span>
          <ExternalLink size={14} />
        </Button>
      </Card>
    </div>
  );
}
