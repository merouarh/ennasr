import type { StaticImageData } from 'next/image';
import type { L10n } from './types';
import careHands from '../../public/images/stock/care-hands.jpg';
import child from '../../public/images/stock/child.jpg';
import consultation from '../../public/images/stock/consultation.jpg';
import ecg from '../../public/images/stock/ecg.jpg';
import echoProbe from '../../public/images/stock/echo-probe.jpg';
import gloves from '../../public/images/stock/gloves.jpg';
import hero from '../../public/images/stock/hero.jpg';
import incubator from '../../public/images/stock/incubator.jpg';
import laboratory from '../../public/images/stock/laboratory.jpg';
import microscope from '../../public/images/stock/microscope.jpg';
import monitor from '../../public/images/stock/monitor.jpg';
import newbornBassinet from '../../public/images/stock/newborn-bassinet.jpg';
import newbornFeet from '../../public/images/stock/newborn-feet.jpg';
import newborn from '../../public/images/stock/newborn.jpg';
import operatingRoom2 from '../../public/images/stock/operating-room-2.jpg';
import operatingRoom from '../../public/images/stock/operating-room.jpg';
import pregnancy from '../../public/images/stock/pregnancy.jpg';
import reception from '../../public/images/stock/reception.jpg';
import room from '../../public/images/stock/room.jpg';
import sleepingBaby from '../../public/images/stock/sleeping-baby.jpg';
import splint from '../../public/images/stock/splint.jpg';
import stethoscope from '../../public/images/stock/stethoscope.jpg';
import surgery from '../../public/images/stock/surgery.jpg';
import testTubes from '../../public/images/stock/test-tubes.jpg';
import ultrasound from '../../public/images/stock/ultrasound.jpg';
import ward from '../../public/images/stock/ward.jpg';
import whiteCoat from '../../public/images/stock/white-coat.jpg';

export interface SiteImage {
  src: StaticImageData;
  alt: L10n;
  /** true = temporary stock photo: the site labels it "Illustrative image". */
  stock: boolean;
  /** CSS object-position, when the subject is off-centre. */
  position?: string;
}

const stock = (src: StaticImageData, fr: string, ar: string, en: string, position?: string): SiteImage => ({
  src, alt: { fr, ar, en }, stock: true, position,
});

/**
 * Every photo on the site. To replace one with a real clinic photo, add the file to
 * public/images/clinic, change the import, update the alt text and set stock to false.
 */
export const images = {
  hero: stock(hero, 'Soignante poussant une couveuse dans un couloir d’hôpital', 'ممرضة تدفع حاضنة في رواق مستشفى', 'Nurse wheeling an incubator along a hospital corridor', '70% 60%'),
  careHands: stock(careHands, 'Deux mains qui se tiennent en signe de soutien', 'يدان متشابكتان تعبيراً عن الدعم', 'Two people holding hands in support'),
  consultation: stock(consultation, 'Main d’un médecin posée sur celle d’une patiente', 'يد طبيب تمسك بيد مريضة', 'Doctor holding a patient’s hand during a consultation'),
  pregnancy: stock(pregnancy, 'Femme enceinte, les mains en forme de cœur sur le ventre', 'امرأة حامل تشكّل بيديها قلباً على بطنها', 'Pregnant woman making a heart shape on her belly'),
  child: stock(child, 'Jeune enfant assis sur un lit', 'طفل صغير جالس على سرير', 'Young child sitting on a bed'),
  newborn: stock(newborn, 'Nouveau-né endormi dans une couverture', 'مولود جديد نائم في بطانية', 'Newborn asleep in a blanket'),
  newbornBassinet: stock(newbornBassinet, 'Nouveau-né couché dans un berceau d’hôpital', 'مولود جديد في سرير المستشفى', 'Newborn lying in a hospital bassinet'),
  incubator: stock(incubator, 'Nouveau-né dans une couveuse', 'مولود جديد داخل حاضنة', 'Newborn in an incubator'),
  stethoscope: stock(stethoscope, 'Stéthoscope tenu devant une blouse blanche', 'سماعة طبية أمام مئزر أبيض', 'Stethoscope held in front of a white coat'),
  ecg: stock(ecg, 'Tracé cardiaque sur un écran de surveillance', 'مخطط نبضات القلب على شاشة مراقبة', 'Heart trace on a monitoring screen'),
  echoProbe: stock(echoProbe, 'Sonde d’échographie tenue par un soignant ganté', 'مسبار تصوير بالصدى في يد مختص يرتدي قفازات', 'Gloved hand holding an ultrasound probe'),
  ultrasound: stock(ultrasound, 'Console d’un appareil d’échographie', 'لوحة تحكم جهاز التصوير بالصدى', 'Control panel of an ultrasound machine'),
  splint: stock(splint, 'Médecin ajustant une attelle de poignet', 'طبيب يضبط جبيرة معصم', 'Doctor fitting a wrist splint'),
  surgery: stock(surgery, 'Chirurgienne masquée au bloc opératoire', 'جرّاحة ترتدي كمامة داخل غرفة العمليات', 'Masked surgeon at work in an operating room'),
  microscope: stock(microscope, 'Observation au microscope dans un laboratoire', 'فحص بالمجهر داخل مخبر', 'Looking through a microscope in a laboratory'),
  testTubes: stock(testTubes, 'Tubes de prélèvement sanguin', 'أنابيب عينات الدم', 'Blood sample tubes'),
  laboratory: stock(laboratory, 'Allée d’un laboratoire d’analyses', 'ممر داخل مخبر تحاليل', 'Aisle in an analysis laboratory'),
  operatingRoom: stock(operatingRoom, 'Bloc opératoire lumineux avec table et éclairage', 'غرفة عمليات مضيئة بطاولة ومصباح جراحي', 'Bright operating room with table and surgical light'),
  operatingRoom2: stock(operatingRoom2, 'Bloc opératoire équipé d’écrans', 'غرفة عمليات مجهّزة بالشاشات', 'Operating room fitted with screens'),
  monitor: stock(monitor, 'Moniteur affichant les constantes d’un patient', 'جهاز مراقبة يعرض المؤشرات الحيوية', 'Monitor showing a patient’s vital signs'),
  room: stock(room, 'Chambre d’hospitalisation avec banquette pour accompagnant', 'غرفة استشفاء مع مقعد للمرافق', 'Hospital room with a seat for a companion'),
  ward: stock(ward, 'Salle d’hospitalisation avec plusieurs lits', 'قاعة استشفاء بعدة أسرّة', 'Hospital ward with several beds'),
  reception: stock(reception, 'Comptoir d’accueil d’un établissement de santé', 'مكتب الاستقبال في مؤسسة صحية', 'Reception desk of a healthcare facility'),
  newbornFeet: stock(newbornFeet, 'Pieds d’un nouveau-né dans une serviette blanche', 'قدما مولود جديد في منشفة بيضاء', 'Newborn’s feet in a white towel'),
  sleepingBaby: stock(sleepingBaby, 'Bébé endormi', 'رضيع نائم', 'Sleeping baby'),
  whiteCoat: stock(whiteCoat, 'Blouse blanche et stéthoscope rouge', 'مئزر أبيض وسماعة طبية حمراء', 'White coat and red stethoscope'),
  gloves: stock(gloves, 'Soignant enfilant des gants', 'مختص يرتدي قفازات طبية', 'Healthcare worker putting on gloves'),
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
