import React, { useState, useEffect, useRef } from 'react';
import { UserData } from '../types';
import UserInputForm from '../components/UserInputForm';
import { useLocalization } from '../localization';

interface ProfilePageProps {
  onSubmit: (data: UserData) => void;
  isLoading: boolean;
  existingData: UserData | null;
  currentUserEmail: string | null;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onSubmit, isLoading, existingData, currentUserEmail }) => {
  const { t } = useLocalization();
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [showUploader, setShowUploader] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    // Load profile picture from localStorage on component mount
    if (currentUserEmail) {
      const usersJSON = localStorage.getItem('users');
      const users = usersJSON ? JSON.parse(usersJSON) : [];
      const user = users.find((u: any) => u.email === currentUserEmail);
      if (user && user.profilePicture) {
        setProfilePic(user.profilePicture);
      }
    }
  }, [currentUserEmail]);

  useEffect(() => {
    // Cleanup camera stream
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const stopCamera = () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
      setIsCameraOn(false);
      setCameraError(null);
  }

  const handleOpenCamera = async () => {
    if (isCameraOn) {
        stopCamera();
        return;
    }
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCameraOn(true);
    } catch (err) {
      console.error("Error accessing camera: ", err);
      if (err instanceof DOMException) {
        if (err.name === "NotFoundError") {
          setCameraError(t('profile.camera.error.notFound'));
        } else if (err.name === "NotAllowedError") {
          setCameraError(t('profile.camera.error.notAllowed'));
        } else {
          setCameraError(t('profile.camera.error.generic'));
        }
      } else {
        setCameraError(t('profile.camera.error.generic'));
      }
    }
  };

  const saveImage = (imageData: string) => {
    if (currentUserEmail) {
      const usersJSON = localStorage.getItem('users');
      let users = usersJSON ? JSON.parse(usersJSON) : [];
      const userIndex = users.findIndex((u: any) => u.email === currentUserEmail);

      if (userIndex > -1) {
        users[userIndex].profilePicture = imageData;
      } else {
        // This case should ideally not happen if user is logged in
        users.push({ email: currentUserEmail, profilePicture: imageData });
      }
      localStorage.setItem('users', JSON.stringify(users));
      setProfilePic(imageData);
      setShowUploader(false);
      stopCamera();
    }
  };
  
  const handleCapture = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        saveImage(dataUrl);
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        saveImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const PlaceholderIcon = () => (
    <svg className="w-full h-full text-gray-300" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row items-center sm:items-start mb-6 border-b pb-6">
        <div className="flex-shrink-0 mb-4 sm:mb-0 sm:mr-6">
          <div className="relative w-32 h-32 rounded-full overflow-hidden bg-gray-100 ring-4 ring-teal-100">
            {profilePic ? <img src={profilePic} alt="Profile" className="w-full h-full object-cover" /> : <PlaceholderIcon />}
          </div>
          <button 
            onClick={() => { setShowUploader(!showUploader); if(showUploader) stopCamera(); }}
            className="w-full mt-2 text-sm font-medium text-teal-600 hover:text-teal-800"
          >
            {t('profile.changePicture')}
          </button>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-700">{t('profile.title')}</h2>
          <p className="text-gray-600 mt-1">
            {t('profile.description')}
          </p>
        </div>
      </div>

      {showUploader && (
        <div className="my-6 p-4 border rounded-lg bg-gray-50 transition-all duration-300">
            {isCameraOn && (
                <div className="mb-4">
                    <video ref={videoRef} autoPlay playsInline className="w-full rounded-md bg-black"></video>
                </div>
            )}
            {cameraError && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 text-sm rounded-md text-center">
                {cameraError}
              </div>
            )}
            <div className="flex flex-wrap gap-2 justify-center">
                <button onClick={handleOpenCamera} className="px-4 py-2 text-sm font-semibold bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                    {isCameraOn ? t('profile.camera.off') : t('profile.camera.on')}
                </button>
                {isCameraOn && (
                    <button onClick={handleCapture} className="px-4 py-2 text-sm font-semibold bg-green-500 text-white rounded-lg hover:bg-green-600">
                        {t('profile.camera.capture')}
                    </button>
                )}
                <label className="cursor-pointer px-4 py-2 text-sm font-semibold bg-gray-600 text-white rounded-lg hover:bg-gray-700">
                    {t('profile.upload')}
                    <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                </label>
            </div>
        </div>
      )}

      <UserInputForm onSubmit={onSubmit} isLoading={isLoading} existingData={existingData} />
    </div>
  );
};

export default ProfilePage;