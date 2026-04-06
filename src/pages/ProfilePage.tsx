import { useState } from 'react';
import { AcademicNavbar } from '../components/layout/AcademicNavbar';
import { Download, Edit2 } from 'lucide-react';

export function ProfilePage() {
  
  const [profileData] = useState({
    name: 'shariar rahman',
    role: 'STUDENT',
    phone: '01880927896',
    email: 'shariarrahman12@gmail.com',
    bloodGroup: '',
    gender: 'Male',
    dob: '2008-01-01',
    college: 'Noakhali Government College',
    hscBatch: '2027',
    fatherName: 'Md. Delowar Hossain',
    fatherPhone: '01815121404',
    fatherProfession: 'Business',
    motherName: 'Nurun Nahar',
    motherPhone: '01815121404',
    motherProfession: 'Housewife',
    tshirtSize: 'M',
    division: 'Chattogram',
    district: 'Noakhali',
    upazila: 'Noakhali Sadar',
    address: 'Maijdee, Noakhali'
  });

  const InputField = ({ label, value, type = 'text', disabled = true }: { label: string, value: string, type?: string, disabled?: boolean }) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="relative">
        <input 
          type={type} 
          value={value} 
          disabled={disabled}
          className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-800 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          readOnly
        />
        <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600">
          <Edit2 size={14} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-24 font-sans">
      <AcademicNavbar />
      
      <div className="max-w-4xl mx-auto px-4 mt-6">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden border-2 border-blue-500">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=shariar" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">{profileData.name}</h1>
              <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded mt-1">
                {profileData.role}
              </span>
            </div>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            <Download size={16} />
            Download Profile
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Login Information</h2>
              <InputField label="Phone Number" value={profileData.phone} />
              <InputField label="Email Address" value={profileData.email} type="email" />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Personal Information</h2>
              <InputField label="Full Name" value={profileData.name} />
              <InputField label="Blood Group" value={profileData.bloodGroup} />
              <InputField label="Gender" value={profileData.gender} />
              <InputField label="Date of Birth" value={profileData.dob} type="date" />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">College Information</h2>
              <InputField label="College Name" value={profileData.college} />
              <InputField label="HSC Batch" value={profileData.hscBatch} />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Father's Information</h2>
              <InputField label="Father's Name" value={profileData.fatherName} />
              <InputField label="Father's Phone Number" value={profileData.fatherPhone} />
              <InputField label="Father's Profession" value={profileData.fatherProfession} />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Mother's Information</h2>
              <InputField label="Mother's Name" value={profileData.motherName} />
              <InputField label="Mother's Phone Number" value={profileData.motherPhone} />
              <InputField label="Mother's Profession" value={profileData.motherProfession} />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Additional Information</h2>
              <InputField label="T-shirt Size" value={profileData.tshirtSize} />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Present Address</h2>
              <InputField label="Division" value={profileData.division} />
              <InputField label="District" value={profileData.district} />
              <InputField label="Upazila" value={profileData.upazila} />
              <InputField label="Address" value={profileData.address} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
