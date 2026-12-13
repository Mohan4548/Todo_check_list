export { exportTasksToJson } from "./exportTasks";
export {
  QUICK_TASK_DRAFT_KEY,
  saveQuickDraft,
  loadQuickDraft,
  clearQuickDraft,
  syncDocumentTitleWithTaskCount,
  updateDomStatusBanner,
  highlightTaskElementInDom,
  appendTemporaryDomBadge,
} from "./domPersistence";
export { getFontColor, isDark, isHexColor } from "./colorUtils";
export { getRandomGreeting } from "./getRandomGreeting";
export { systemInfo } from "./getSystemInfo";
export { saveQRCode } from "./saveQRCode";
export { showToast } from "./showToast";
export { generateUUID } from "./generateUUID";
export { generateDefaultUsername } from "./generateUsername";
export { timeAgo, formatDate, calculateDateDifference, shortRelativeTime } from "./timeUtils";
export {
  initDB,
  deleteProfilePictureFromDB,
  fileToBase64,
  getProfilePictureFromDB,
  saveProfilePictureInDB,
  validateImageFile,
  optimizeProfilePicture,
  ALLOWED_PFP_TYPES,
} from "./profilePictureStorage";
