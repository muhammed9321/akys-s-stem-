function MiniProfile() {
  const [profileImage, setProfileImage] = useState('https://via.placeholder.com/40x40.png?text=Profil');
  const [profileOpen, setProfileOpen] = useState(false);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => setProfileImage(ev.target.result);
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-[99999]">
      <div className="cursor-pointer" onClick={() => setProfileOpen(!profileOpen)}>
        <img
          src={profileImage}
          alt="Profil"
          className="h-12 w-12 rounded-full border-2 border-blue-500 shadow-lg object-cover"
        />
      </div>
      {profileOpen && (
        <div
          className="absolute top-16 right-0 bg-white p-4 rounded-lg shadow-xl w-72 z-[99999]"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="absolute top-2 right-2 text-gray-700 text-xl"
            onClick={() => setProfileOpen(false)}
          >
            ×
          </button>
          <h2 className="text-lg font-bold mb-2">Profil Bilgileri</h2>
          <img
            src={profileImage}
            alt="Profil"
            className="h-20 w-20 rounded-full mx-auto mb-4 object-cover"
          />
          <div className="mb-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Fotoğraf Değiştir</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full text-sm text-gray-500"
            />
          </div>
          <p className="text-sm mb-1">Ad Soyad: Ahmet Yılmaz</p>
          <p className="text-sm mb-1">Görev: Koordinatör</p>
          <p className="text-sm">Telefon: +90 555 123 45 67</p>
        </div>
      )}
    </div>
  );
}