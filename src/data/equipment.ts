import type { ImageKey } from './images';
import type { SpecialityIcon } from './specialities';
import type { L10n } from './types';

export interface Equipment {
  id: string;
  icon: SpecialityIcon | 'icu';
  image: ImageKey;
  title: L10n;
  description: L10n;
  purpose: L10n;
  patient: L10n;
}

/** General explanations only. Add brands, models or specifications once the clinic confirms them. */
export const equipment: Equipment[] = [
  {
    id: 'ultrasound', icon: 'echo', image: 'ultrasound',
    title: { fr: 'Échographie', ar: 'التصوير بالصدى', en: 'Ultrasound' },
    description: { fr: 'Des ultrasons produisent des images en direct de l’intérieur du corps.', ar: 'موجات فوق صوتية تنتج صوراً مباشرة لداخل الجسم.', en: 'Sound waves create live images of the inside of the body.' },
    purpose: { fr: 'Suivre une grossesse et examiner de nombreux organes, sans rayons X.', ar: 'متابعة الحمل وفحص العديد من الأعضاء، دون أشعة سينية.', en: 'Following a pregnancy and examining many organs, without X-rays.' },
    patient: { fr: 'L’examen est indolore. Selon la zone étudiée, on peut vous demander d’être à jeun ou d’avoir la vessie pleine.', ar: 'الفحص غير مؤلم. حسب المنطقة المفحوصة، قد يُطلب منكم الصيام أو أن تكون المثانة ممتلئة.', en: 'The scan is painless. Depending on the area, you may be asked to fast or to have a full bladder.' },
  },
  {
    id: 'ecg', icon: 'ecg', image: 'ecg',
    title: { fr: 'ECG', ar: 'تخطيط القلب', en: 'ECG' },
    description: { fr: 'Des électrodes posées sur la peau enregistrent l’activité électrique du cœur.', ar: 'أقطاب توضع على الجلد لتسجيل النشاط الكهربائي للقلب.', en: 'Electrodes on the skin record the heart’s electrical activity.' },
    purpose: { fr: 'Repérer des troubles du rythme et orienter le diagnostic cardiaque.', ar: 'كشف اضطرابات النبض وتوجيه تشخيص أمراض القلب.', en: 'Detecting rhythm problems and guiding a heart diagnosis.' },
    patient: { fr: 'Quelques minutes suffisent. Restez allongé, détendu, et respirez normalement.', ar: 'بضع دقائق تكفي. ابقوا مستلقين ومسترخين وتنفّسوا بشكل طبيعي.', en: 'It takes a few minutes. Lie still, relax and breathe normally.' },
  },
  {
    id: 'phototherapy', icon: 'light', image: 'newbornBassinet',
    title: { fr: 'Photothérapie', ar: 'العلاج الضوئي', en: 'Phototherapy' },
    description: { fr: 'Une lumière spécifique éclaire la peau du nouveau-né sous surveillance.', ar: 'ضوء خاص يُسلَّط على بشرة المولود تحت المراقبة.', en: 'A specific light shines on the newborn’s skin under supervision.' },
    purpose: { fr: 'Traiter la jaunisse du nouveau-né en aidant à éliminer la bilirubine.', ar: 'علاج اليرقان عند المولود بالمساعدة على التخلص من البيليروبين.', en: 'Treating newborn jaundice by helping to clear bilirubin.' },
    patient: { fr: 'Les yeux du bébé sont protégés. La durée dépend de ses résultats d’analyses.', ar: 'تُحمى عينا المولود، وتتوقف المدة على نتائج تحاليله.', en: 'The baby’s eyes are protected. The length depends on test results.' },
  },
  {
    id: 'incubators', icon: 'incubator', image: 'incubator',
    title: { fr: 'Couveuses', ar: 'الحاضنات', en: 'Incubators' },
    description: { fr: 'Un espace clos et chauffé protège le nouveau-né tout en le gardant visible.', ar: 'حيّز مغلق ودافئ يحمي المولود مع إبقائه تحت النظر.', en: 'A closed, heated space protects the newborn while keeping the baby in view.' },
    purpose: { fr: 'Maintenir la température des bébés prématurés ou de petit poids.', ar: 'الحفاظ على حرارة المواليد الخدّج أو ناقصي الوزن.', en: 'Keeping premature or low-weight babies warm.' },
    patient: { fr: 'L’équipe explique aux parents comment être présents auprès de leur bébé.', ar: 'يشرح الفريق للوالدين كيف يكونان بجانب مولودهما.', en: 'The team shows parents how to be present for their baby.' },
  },
  {
    id: 'operating-room', icon: 'surgery', image: 'operatingRoom',
    title: { fr: 'Bloc opératoire', ar: 'غرفة العمليات', en: 'Operating room' },
    description: { fr: 'Un espace réservé aux interventions, soumis à des règles d’hygiène strictes.', ar: 'فضاء مخصّص للعمليات يخضع لقواعد نظافة صارمة.', en: 'A space reserved for operations, under strict hygiene rules.' },
    purpose: { fr: 'Réaliser les interventions chirurgicales dans un environnement contrôlé.', ar: 'إجراء العمليات الجراحية في بيئة مضبوطة.', en: 'Carrying out surgery in a controlled environment.' },
    patient: { fr: 'L’équipe vous remet des consignes avant l’intervention. Suivez-les précisément, surtout pour le jeûne.', ar: 'يسلّمكم الفريق تعليمات قبل العملية. اتّبعوها بدقة، خاصة ما يتعلق بالصيام.', en: 'You receive instructions before surgery. Follow them closely, especially about fasting.' },
  },
  {
    id: 'intensive-care', icon: 'icu', image: 'monitor',
    title: { fr: 'Réanimation', ar: 'الإنعاش', en: 'Intensive care' },
    description: { fr: 'Les constantes vitales du patient sont surveillées de près.', ar: 'تُراقَب المؤشرات الحيوية للمريض عن كثب.', en: 'The patient’s vital signs are watched closely.' },
    purpose: { fr: 'Prendre en charge les patients qui ont besoin d’une surveillance rapprochée.', ar: 'التكفّل بالمرضى الذين يحتاجون إلى مراقبة دقيقة.', en: 'Caring for patients who need close monitoring.' },
    patient: { fr: 'Les visites sont encadrées. Demandez à l’équipe les horaires et les règles à suivre.', ar: 'الزيارات منظّمة. اسألوا الفريق عن الأوقات والقواعد المتّبعة.', en: 'Visits are regulated. Ask the team about times and rules.' },
  },
];
