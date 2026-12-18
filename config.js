// Case photos settings. Edit with Notepad, save, then upload the dist folder again.
window.CASE_CONFIG = {
  // 'google' to test with Google Drive, 'microsoft' for OneDrive.
  provider: 'google',

  // Google test: OAuth client ID from Google Cloud console (ends with .apps.googleusercontent.com)
  googleClientId: '419398232660-2u7v5qtd2r7knuju4o54opc0e1silhni.apps.googleusercontent.com',

  // Microsoft: from the Entra app registration
  microsoftClientId: '',
  microsoftTenantId: 'organizations',

  rootFolder: 'Case Opening Photos',

  // Photos are shrunk on the phone before upload to save data on weak signal.
  // Long edge in pixels (2560 is clear enough to read labels and see damage). 0 = upload the original photo.
  photoMaxSide: 2560,
  photoQuality: 0.85,

  // Print the date and time the photo was taken in the bottom-right corner (true / false).
  photoTimestamp: true,
};
