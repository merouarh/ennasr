import type { ImageKey } from './images';
import type { L10n, L10nList } from './types';

export const specialityGroups = ['family', 'heart', 'surgery', 'diagnosis'] as const;
export type SpecialityGroup = (typeof specialityGroups)[number];

export type SpecialityIcon =
  | 'pregnancy' | 'child' | 'newborn' | 'light' | 'incubator' | 'heart'
  | 'ecg' | 'echo' | 'bone' | 'surgery' | 'lab';

export interface Speciality {
  slug: string;
  group: SpecialityGroup;
  icon: SpecialityIcon;
  image: ImageKey;
  title: L10n;
  short: L10n;
  description: L10n;
  /** General scope of the field, shown with a "please confirm" note. Not a list of guaranteed services. */
  covers: L10nList;
  prepare: L10nList;
}

export const specialities: Speciality[] = [
  {
    slug: 'gynecologie-obstetrique', group: 'family', icon: 'pregnancy', image: 'pregnancy',
    title: { fr: 'Gynécologie obstétrique', ar: 'أمراض النساء والتوليد', en: 'Obstetrics and gynaecology' },
    short: { fr: 'Suivi de la grossesse, accouchement et santé de la femme.', ar: 'متابعة الحمل والولادة وصحة المرأة.', en: 'Pregnancy care, childbirth and women’s health.' },
    description: {
      fr: 'La gynécologie obstétrique accompagne les femmes à chaque étape de leur vie. L’obstétrique suit la grossesse, l’accouchement et les jours qui suivent. La gynécologie s’occupe de la prévention, du dépistage et du traitement des affections féminines.',
      ar: 'يرافق طب النساء والتوليد المرأة في كل مراحل حياتها. يُعنى التوليد بمتابعة الحمل والولادة والأيام التي تليها، بينما يهتم طب النساء بالوقاية والكشف المبكر وعلاج الأمراض النسائية.',
      en: 'Obstetrics and gynaecology supports women at every stage of life. Obstetrics follows pregnancy, childbirth and the days after birth. Gynaecology covers prevention, screening and treatment of conditions that affect women.',
    },
    covers: {
      fr: ['Consultations de suivi de grossesse', 'Accouchement et suites de couches', 'Consultations gynécologiques', 'Conseils avant et après la naissance'],
      ar: ['استشارات متابعة الحمل', 'الولادة والعناية بعدها', 'الاستشارات النسائية', 'نصائح قبل الولادة وبعدها'],
      en: ['Pregnancy check-ups', 'Childbirth and postnatal care', 'Gynaecology consultations', 'Advice before and after birth'],
    },
    prepare: {
      fr: ['Apportez votre carnet de grossesse et vos derniers examens.', 'Notez la date de vos dernières règles et vos traitements en cours.', 'Enceinte, appelez sans attendre en cas de saignement, de forte douleur ou de baisse des mouvements du bébé.'],
      ar: ['أحضري دفتر الحمل وآخر الفحوصات.', 'سجّلي تاريخ آخر دورة شهرية والأدوية التي تتناولينها.', 'أثناء الحمل، اتصلي فوراً عند حدوث نزيف أو ألم شديد أو تراجع في حركة الجنين.'],
      en: ['Bring your pregnancy record and latest test results.', 'Note the date of your last period and any medicines you take.', 'If you are pregnant, call straight away for bleeding, severe pain or reduced movements from your baby.'],
    },
  },
  {
    slug: 'pediatrie', group: 'family', icon: 'child', image: 'child',
    title: { fr: 'Pédiatrie', ar: 'طب الأطفال', en: 'Paediatrics' },
    short: { fr: 'La santé de l’enfant, du nourrisson à l’adolescent.', ar: 'صحة الطفل من الرضاعة إلى المراهقة.', en: 'Children’s health, from infancy to adolescence.' },
    description: {
      fr: 'La pédiatrie suit la croissance et le développement de l’enfant, prévient les maladies et les soigne. Le pédiatre écoute autant l’enfant que ses parents et explique chaque étape.',
      ar: 'يتابع طب الأطفال نمو الطفل وتطوره، ويقي من الأمراض ويعالجها. يصغي الطبيب إلى الطفل ووالديه معاً، ويشرح كل خطوة.',
      en: 'Paediatrics follows a child’s growth and development, prevents illness and treats it. The paediatrician listens to the child as much as to the parents, and explains each step.',
    },
    covers: {
      fr: ['Consultations pour maladies courantes', 'Suivi de la croissance', 'Conseils sur l’alimentation et le sommeil', 'Orientation vers d’autres spécialités si besoin'],
      ar: ['استشارات الأمراض الشائعة', 'متابعة النمو', 'نصائح حول التغذية والنوم', 'التوجيه إلى تخصصات أخرى عند الحاجة'],
      en: ['Consultations for common illnesses', 'Growth monitoring', 'Advice on feeding and sleep', 'Referral to other specialities when needed'],
    },
    prepare: {
      fr: ['Apportez le carnet de santé et le carnet de vaccination.', 'Notez les symptômes, leur début et la température relevée.', 'Prenez un objet familier pour rassurer votre enfant.'],
      ar: ['أحضروا الدفتر الصحي ودفتر التلقيح.', 'سجّلوا الأعراض ووقت بدايتها ودرجة الحرارة.', 'خذوا معكم غرضاً مألوفاً يطمئن طفلكم.'],
      en: ['Bring the health and vaccination records.', 'Note the symptoms, when they began and any temperature readings.', 'Bring a familiar object to comfort your child.'],
    },
  },
  {
    slug: 'neonatologie', group: 'family', icon: 'newborn', image: 'newborn',
    title: { fr: 'Néonatologie', ar: 'طب حديثي الولادة', en: 'Neonatal care' },
    short: { fr: 'Surveillance et soins des nouveau-nés fragiles.', ar: 'مراقبة ورعاية المواليد الذين يحتاجون عناية خاصة.', en: 'Monitoring and care for newborns who need extra support.' },
    description: {
      fr: 'La néonatologie prend en charge les nouveau-nés qui ont besoin d’une attention particulière, par exemple en cas de prématurité ou de difficulté d’adaptation après la naissance.',
      ar: 'يتكفّل طب حديثي الولادة بالمواليد الذين يحتاجون إلى عناية خاصة، مثل الأطفال الخدّج أو من يواجهون صعوبة في التأقلم بعد الولادة.',
      en: 'Neonatal care looks after newborns who need special attention, for example after a premature birth or when a baby has difficulty adapting in the first hours.',
    },
    covers: {
      fr: ['Surveillance des premiers jours', 'Soins aux bébés nés prématurément', 'Aide à l’alimentation', 'Accompagnement des parents'],
      ar: ['المراقبة في الأيام الأولى', 'رعاية المواليد الخدّج', 'المساعدة على التغذية', 'مرافقة الوالدين'],
      en: ['Monitoring in the first days', 'Care for babies born early', 'Help with feeding', 'Support for parents'],
    },
    prepare: {
      fr: ['Apportez les documents de la maternité et le carnet de santé.', 'Demandez à l’équipe les règles de visite et d’hygiène.', 'Lavez-vous soigneusement les mains avant d’approcher bébé.'],
      ar: ['أحضروا وثائق الولادة والدفتر الصحي.', 'اسألوا الفريق عن قواعد الزيارة والنظافة.', 'اغسلوا أيديكم جيداً قبل الاقتراب من المولود.'],
      en: ['Bring the maternity documents and health record.', 'Ask the team about visiting and hygiene rules.', 'Wash your hands carefully before going near the baby.'],
    },
  },
  {
    slug: 'phototherapie', group: 'family', icon: 'light', image: 'newbornBassinet',
    title: { fr: 'Photothérapie', ar: 'العلاج الضوئي', en: 'Phototherapy' },
    short: { fr: 'Une lumière adaptée pour traiter la jaunisse du nouveau-né.', ar: 'ضوء خاص لعلاج اليرقان عند حديثي الولادة.', en: 'Light treatment for newborn jaundice.' },
    description: {
      fr: 'La photothérapie expose la peau du nouveau-né à une lumière spécifique qui aide à éliminer la bilirubine, la substance responsable de la jaunisse. Le médecin décide du traitement et de sa durée selon les résultats du bébé.',
      ar: 'يعرّض العلاج الضوئي بشرة المولود لضوء خاص يساعد على التخلص من البيليروبين، وهي المادة المسببة لليرقان (الصفرة). يحدّد الطبيب العلاج ومدته حسب نتائج فحوصات المولود.',
      en: 'Phototherapy exposes a newborn’s skin to a specific light that helps clear bilirubin, the substance that causes jaundice. The doctor decides on the treatment and its length from the baby’s results.',
    },
    covers: {
      fr: ['Traitement de la jaunisse sur avis médical', 'Protection des yeux pendant la séance', 'Surveillance pendant le traitement'],
      ar: ['علاج اليرقان بناءً على رأي الطبيب', 'حماية العينين أثناء الجلسة', 'المراقبة طيلة العلاج'],
      en: ['Treatment of jaundice on medical advice', 'Eye protection during sessions', 'Monitoring throughout treatment'],
    },
    prepare: {
      fr: ['Consultez si la peau ou les yeux de votre bébé jaunissent.', 'Apportez les résultats d’analyses déjà réalisés.', 'Demandez à l’équipe comment poursuivre l’allaitement.'],
      ar: ['استشيروا الطبيب إذا لاحظتم اصفرار بشرة المولود أو عينيه.', 'أحضروا نتائج التحاليل السابقة.', 'اسألوا الفريق عن كيفية مواصلة الرضاعة.'],
      en: ['See a doctor if your baby’s skin or eyes turn yellow.', 'Bring any test results you already have.', 'Ask the team how to continue breastfeeding.'],
    },
  },
  {
    slug: 'couveuses', group: 'family', icon: 'incubator', image: 'incubator',
    title: { fr: 'Couveuses', ar: 'الحاضنات', en: 'Incubators' },
    short: { fr: 'Un environnement chaud et protégé pour les bébés fragiles.', ar: 'بيئة دافئة ومحمية للمواليد الضعفاء.', en: 'A warm, protected space for fragile babies.' },
    description: {
      fr: 'La couveuse maintient le nouveau-né dans un environnement chaud et protégé pendant que l’équipe surveille son état. Elle est utilisée surtout pour les bébés prématurés ou de petit poids.',
      ar: 'توفّر الحاضنة للمولود بيئة دافئة ومحمية بينما يراقب الفريق حالته. تُستعمل خصوصاً للمواليد الخدّج أو ناقصي الوزن.',
      en: 'An incubator keeps a newborn in a warm, protected environment while the team monitors the baby’s condition. It is mostly used for babies who are premature or have a low birth weight.',
    },
    covers: {
      fr: ['Maintien de la température du bébé', 'Surveillance par l’équipe soignante', 'Accompagnement des parents auprès de leur enfant'],
      ar: ['الحفاظ على حرارة المولود', 'المراقبة من طرف الفريق الطبي', 'مرافقة الوالدين بجانب طفلهم'],
      en: ['Keeping the baby’s temperature steady', 'Monitoring by the care team', 'Supporting parents beside their child'],
    },
    prepare: {
      fr: ['En cas de transfert, appelez d’abord la clinique pour vérifier la disponibilité.', 'Préparez le dossier médical du bébé.', 'Demandez quand et comment toucher votre bébé en toute sécurité.'],
      ar: ['في حالة التحويل، اتصلوا أولاً بالعيادة للتأكد من توفّر مكان.', 'حضّروا الملف الطبي للمولود.', 'اسألوا متى وكيف يمكنكم لمس طفلكم بأمان.'],
      en: ['For a transfer, call the clinic first to check availability.', 'Prepare the baby’s medical file.', 'Ask when and how you can safely touch your baby.'],
    },
  },
  {
    slug: 'exploration-cardiaque', group: 'heart', icon: 'heart', image: 'stethoscope',
    title: { fr: 'Exploration cardiaque', ar: 'فحوصات القلب', en: 'Cardiac assessment' },
    short: { fr: 'Des examens pour comprendre le fonctionnement du cœur.', ar: 'فحوصات لفهم عمل القلب.', en: 'Tests that show how the heart is working.' },
    description: {
      fr: 'L’exploration cardiaque réunit les examens qui évaluent le rythme, la structure et le fonctionnement du cœur. Le médecin choisit l’examen adapté à vos symptômes et à vos antécédents.',
      ar: 'تجمع فحوصات القلب الاختبارات التي تقيّم إيقاع القلب وبنيته ووظيفته. يختار الطبيب الفحص المناسب حسب الأعراض والسوابق المرضية.',
      en: 'Cardiac assessment brings together the tests that evaluate the heart’s rhythm, structure and function. The doctor chooses the test that suits your symptoms and history.',
    },
    covers: {
      fr: ['Évaluation des symptômes cardiaques', 'Électrocardiogramme (ECG)', 'Échocardiographie', 'Explication des résultats'],
      ar: ['تقييم الأعراض القلبية', 'تخطيط القلب الكهربائي', 'تصوير القلب بالصدى', 'شرح النتائج'],
      en: ['Assessment of heart symptoms', 'Electrocardiogram (ECG)', 'Echocardiography', 'Explanation of results'],
    },
    prepare: {
      fr: ['Apportez vos anciens examens cardiaques et vos ordonnances.', 'Poursuivez vos traitements, sauf avis contraire du médecin.', 'Douleur dans la poitrine ou essoufflement soudain : c’est une urgence, appelez immédiatement.'],
      ar: ['أحضروا فحوصات القلب السابقة والوصفات الطبية.', 'واصلوا أدويتكم ما لم يطلب الطبيب خلاف ذلك.', 'ألم في الصدر أو ضيق تنفس مفاجئ حالة مستعجلة: اتصلوا فوراً.'],
      en: ['Bring earlier heart tests and prescriptions.', 'Keep taking your medicines unless your doctor says otherwise.', 'Chest pain or sudden breathlessness is an emergency: call immediately.'],
    },
  },
  {
    slug: 'ecg', group: 'heart', icon: 'ecg', image: 'ecg',
    title: { fr: 'ECG', ar: 'تخطيط القلب الكهربائي', en: 'Electrocardiogram (ECG)' },
    short: { fr: 'L’enregistrement du rythme cardiaque, rapide et sans douleur.', ar: 'تسجيل سريع وغير مؤلم لنبضات القلب.', en: 'A quick, painless recording of your heartbeat.' },
    description: {
      fr: 'L’électrocardiogramme enregistre l’activité électrique du cœur grâce à des électrodes posées sur la peau. Il aide à repérer des troubles du rythme et d’autres anomalies. L’examen dure quelques minutes.',
      ar: 'يسجّل تخطيط القلب النشاط الكهربائي للقلب بواسطة أقطاب توضع على الجلد. يساعد على كشف اضطرابات النبض وغيرها، ولا يستغرق سوى بضع دقائق.',
      en: 'An electrocardiogram records the heart’s electrical activity through electrodes placed on the skin. It helps detect rhythm problems and other irregularities, and takes only a few minutes.',
    },
    covers: {
      fr: ['Enregistrement au repos', 'Aide au diagnostic des troubles du rythme', 'Contrôle dans le cadre d’un suivi médical'],
      ar: ['التسجيل في وضع الراحة', 'المساعدة على تشخيص اضطرابات النبض', 'المراقبة ضمن المتابعة الطبية'],
      en: ['Resting recording', 'Help in diagnosing rhythm problems', 'Checks as part of ongoing care'],
    },
    prepare: {
      fr: ['Portez un vêtement facile à ouvrir.', 'N’appliquez pas de crème sur la poitrine le jour de l’examen.', 'Il n’est en général pas nécessaire d’être à jeun.'],
      ar: ['ارتدوا ملابس يسهل فتحها.', 'لا تضعوا كريماً على الصدر يوم الفحص.', 'لا يُشترط الصيام في العادة.'],
      en: ['Wear clothing that opens easily.', 'Do not apply cream to your chest on the day.', 'You usually do not need to fast.'],
    },
  },
  {
    slug: 'echocardiographie', group: 'heart', icon: 'echo', image: 'echoProbe',
    title: { fr: 'Échocardiographie', ar: 'تصوير القلب بالصدى', en: 'Echocardiography' },
    short: { fr: 'Des images du cœur en mouvement, par ultrasons.', ar: 'صور للقلب أثناء حركته بالموجات فوق الصوتية.', en: 'Moving images of the heart, made with ultrasound.' },
    description: {
      fr: 'L’échocardiographie utilise des ultrasons pour montrer le cœur en mouvement. Le médecin observe les cavités, les valves et la façon dont le cœur se contracte, sans rayons X.',
      ar: 'يستعمل تصوير القلب بالصدى الموجات فوق الصوتية لإظهار القلب أثناء حركته. يلاحظ الطبيب الحجرات والصمامات وطريقة انقباض القلب، دون أشعة سينية.',
      en: 'Echocardiography uses ultrasound to show the heart in motion. The doctor looks at the chambers, the valves and how the heart contracts, without X-rays.',
    },
    covers: {
      fr: ['Étude des valves et des cavités', 'Évaluation de la contraction du cœur', 'Suivi d’une maladie cardiaque connue'],
      ar: ['دراسة الصمامات والحجرات', 'تقييم انقباض القلب', 'متابعة مرض قلبي معروف'],
      en: ['Study of valves and chambers', 'Assessment of heart contraction', 'Follow-up of a known heart condition'],
    },
    prepare: {
      fr: ['Apportez vos précédents comptes rendus.', 'Un gel est appliqué sur la peau, prévoyez une tenue confortable.', 'L’examen est indolore. Demandez à l’avance si une préparation est nécessaire.'],
      ar: ['أحضروا التقارير السابقة.', 'يوضع هلام على الجلد، لذا ارتدوا ملابس مريحة.', 'الفحص غير مؤلم. اسألوا مسبقاً إن كان يتطلب تحضيراً.'],
      en: ['Bring earlier reports.', 'A gel is applied to the skin, so wear comfortable clothes.', 'The test is painless. Ask beforehand whether you need to prepare.'],
    },
  },
  {
    slug: 'orthopedie', group: 'surgery', icon: 'bone', image: 'splint',
    title: { fr: 'Orthopédie', ar: 'جراحة العظام', en: 'Orthopaedics' },
    short: { fr: 'Os, articulations, muscles et tendons.', ar: 'العظام والمفاصل والعضلات والأوتار.', en: 'Bones, joints, muscles and tendons.' },
    description: {
      fr: 'L’orthopédie traite les affections et les blessures des os, des articulations, des muscles et des tendons. Le traitement peut être médical, par immobilisation ou chirurgical, selon chaque situation.',
      ar: 'تعالج جراحة العظام أمراض وإصابات العظام والمفاصل والعضلات والأوتار. قد يكون العلاج بالأدوية أو بالتثبيت أو بالجراحة حسب كل حالة.',
      en: 'Orthopaedics treats conditions and injuries of the bones, joints, muscles and tendons. Treatment may involve medicine, immobilisation or surgery, depending on the situation.',
    },
    covers: {
      fr: ['Consultations pour douleurs articulaires', 'Prise en charge des traumatismes', 'Suivi après immobilisation ou intervention'],
      ar: ['استشارات آلام المفاصل', 'التكفّل بالإصابات والكسور', 'المتابعة بعد التثبيت أو العملية'],
      en: ['Consultations for joint pain', 'Care for injuries', 'Follow-up after immobilisation or surgery'],
    },
    prepare: {
      fr: ['Apportez vos radiographies, IRM ou scanners.', 'Portez des vêtements qui dégagent la zone douloureuse.', 'Après un choc, évitez de bouger le membre blessé et appelez-nous.'],
      ar: ['أحضروا صور الأشعة أو الرنين المغناطيسي أو السكانير.', 'ارتدوا ملابس تسهّل فحص المنطقة المؤلمة.', 'بعد أي صدمة، تجنّبوا تحريك الطرف المصاب واتصلوا بنا.'],
      en: ['Bring X-rays, MRI or CT scans.', 'Wear clothes that leave the painful area accessible.', 'After an impact, avoid moving the injured limb and call us.'],
    },
  },
  {
    slug: 'chirurgie-generale', group: 'surgery', icon: 'surgery', image: 'surgery',
    title: { fr: 'Chirurgie générale', ar: 'الجراحة العامة', en: 'General surgery' },
    short: { fr: 'De la consultation préopératoire au suivi.', ar: 'من الاستشارة قبل العملية إلى المتابعة بعدها.', en: 'From the first consultation to follow-up.' },
    description: {
      fr: 'La chirurgie générale prend en charge des affections qui nécessitent une intervention, notamment de l’abdomen et de la paroi abdominale. Le chirurgien vous explique l’intervention, ses bénéfices et ses risques avant toute décision.',
      ar: 'تتكفّل الجراحة العامة بالحالات التي تتطلب تدخلاً جراحياً، خاصة في البطن وجداره. يشرح لكم الجرّاح العملية وفوائدها ومخاطرها قبل أي قرار.',
      en: 'General surgery treats conditions that call for an operation, particularly of the abdomen and abdominal wall. The surgeon explains the operation, its benefits and its risks before any decision.',
    },
    covers: {
      fr: ['Consultation avant l’intervention', 'Intervention au bloc opératoire', 'Surveillance après l’opération', 'Suivi de la cicatrisation'],
      ar: ['الاستشارة قبل العملية', 'إجراء العملية في غرفة العمليات', 'المراقبة بعد العملية', 'متابعة التئام الجرح'],
      en: ['Consultation before surgery', 'Surgery in the operating room', 'Monitoring after the operation', 'Follow-up of wound healing'],
    },
    prepare: {
      fr: ['Signalez vos allergies et tous vos traitements, surtout les anticoagulants.', 'Respectez les consignes de jeûne données par l’équipe.', 'Prévoyez un accompagnant pour le retour à domicile.'],
      ar: ['أخبروا الفريق بالحساسية وبكل أدويتكم، خاصة مميّعات الدم.', 'التزموا بتعليمات الصيام التي يقدمها الفريق.', 'رتّبوا وجود مرافق عند العودة إلى المنزل.'],
      en: ['Tell us about allergies and all your medicines, especially blood thinners.', 'Follow the fasting instructions given by the team.', 'Arrange for someone to go home with you.'],
    },
  },
  {
    slug: 'laboratoire-analyse-medicale', group: 'diagnosis', icon: 'lab', image: 'microscope',
    title: { fr: 'Laboratoire d’analyse médicale', ar: 'مخبر التحاليل الطبية', en: 'Medical laboratory' },
    short: { fr: 'Prélèvements et analyses pour orienter le diagnostic.', ar: 'أخذ العينات وتحليلها لتوجيه التشخيص.', en: 'Samples and tests that guide a diagnosis.' },
    description: {
      fr: 'Le laboratoire analyse des échantillons, comme le sang ou l’urine, pour aider le médecin à poser un diagnostic, à suivre une maladie ou à préparer une intervention. Votre médecin interprète les résultats avec vous.',
      ar: 'يحلّل المخبر عينات مثل الدم أو البول لمساعدة الطبيب على التشخيص أو متابعة مرض أو التحضير لعملية. يفسّر طبيبكم النتائج معكم.',
      en: 'The laboratory analyses samples such as blood or urine to help doctors reach a diagnosis, follow a condition or prepare for an operation. Your doctor goes through the results with you.',
    },
    covers: {
      fr: ['Prélèvements sur ordonnance', 'Analyses de suivi', 'Bilans avant une intervention'],
      ar: ['أخذ العينات بناءً على وصفة', 'تحاليل المتابعة', 'التحاليل قبل العمليات'],
      en: ['Samples taken on prescription', 'Follow-up tests', 'Tests before an operation'],
    },
    prepare: {
      fr: ['Apportez votre ordonnance et votre pièce d’identité.', 'Demandez si vous devez être à jeun : cela dépend de l’analyse.', 'Signalez tout traitement en cours.'],
      ar: ['أحضروا الوصفة الطبية وبطاقة الهوية.', 'اسألوا إن كان الصيام مطلوباً، فذلك يختلف حسب التحليل.', 'أخبرونا بأي علاج تتناولونه.'],
      en: ['Bring your prescription and ID.', 'Ask whether you need to fast: it depends on the test.', 'Mention any treatment you are taking.'],
    },
  },
];

export const getSpeciality = (slug: string) => specialities.find((s) => s.slug === slug);
export const specialitiesIn = (group: SpecialityGroup) => specialities.filter((s) => s.group === group);
