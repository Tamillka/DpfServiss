const popups = {};

/*
 * UserPopup
 */
import UserPopup, { settings as UserPopupSettings } from 'admin/popups/user';
popups[UserPopupSettings.name] = {
	popup: UserPopup,
	settings: UserPopupSettings,
};

/*
 * TranslationPopup
 */
import TranslationPopup, {
	settings as TranslationPopupSettings,
} from 'admin/popups/translation';
popups[TranslationPopupSettings.name] = {
	popup: TranslationPopup,
	settings: TranslationPopupSettings,
};

/*
 * MetaDataPopup
 */
import MetaDataPopup, {
	settings as MetaDataPopupSettings,
} from 'admin/popups/meta_data';
popups[MetaDataPopupSettings.name] = {
	popup: MetaDataPopup,
	settings: MetaDataPopupSettings,
};

//<editor-fold defaultstate="collapsed" desc="CMS popups">
/*
 * ChangePasswordPopup
 */
import ChangePasswordPopup, {
	settings as ChangePasswordPopupSettings,
} from 'admin/popups/extra/change_password';
popups[ChangePasswordPopupSettings.name] = {
	popup: ChangePasswordPopup,
	settings: ChangePasswordPopupSettings,
};
// /*
//  * CMSPopup
//  */
// import CMSPopup, { settings as CMSPopupSettings } from 'admin/popups/cms';
// popups[CMSPopupSettings.name] = {
// 	popup: CMSPopup,
// 	settings: CMSPopupSettings,
// };
// //</editor-fold>

export default popups;
