import UserDataRaw from "./UserData.gql?raw";
import UserSettingsRaw from "./UserSettings.gql?raw";
import UpdateUserMetadataRaw from "./UpdateUserMetadata.gql?raw";
import UploadUserAvatarRaw from "./UploadUserAvatar.gql?raw";
import UserDataByUserNameRaw from "./UserDataByUserName.gql?raw";
import UpdateFollowStateRaw from "./UpdateFollowState.gql?raw";
import UploadChartRaw from "./UploadChart.gql?raw";

export const UserData = UserDataRaw as string;
export const UserSettings = UserSettingsRaw as string;
export const UpdateUserMetadata = UpdateUserMetadataRaw as string;
export const UploadUserAvatar = UploadUserAvatarRaw as string;
export const UserDataByUserName = UserDataByUserNameRaw as string;
export const UpdateFollowState = UpdateFollowStateRaw as string;
export const UploadChart = UploadChartRaw as string;