import React, { useState, useEffect } from "react";
import {
  Home,
  Users,
  Image,
  Trophy,
  Bell,
  MessageCircle,
  GraduationCap,
  ShieldCheck,
  Menu,
  X,
  Moon,
  Sun,
  Upload,
  Trash2,
  Plus,
  Search,
  BookOpen,
  LogOut,
  Star,
  Award,
  Users2,
  Building2,
} from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function App() {
  const [access, setAccess] = useState("");
  const [page, setPage] = useState("entry");
  const [dark, setDark] = useState(false);
  const [sidebar, setSidebar] = useState(false);
  const [logo, setLogo] = useState<string | null>(null);
  const [selectedImagesToDelete, setSelectedImagesToDelete] = useState<number[]>([]);

  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: "Student", text: "Welcome to PM SHRI GMSSS SARKAGHAT!" },
  ]);

  const [message, setMessage] = useState("");

  const [students, setStudents] = useState([
    { name: "Rahul Sharma", class: "10th" },
    { name: "Anjali Thakur", class: "12th" },
    { name: "Rohit Verma", class: "9th" },
  ]);

  const [teachers, setTeachers] = useState([
    { name: "Mr. Kumar", subject: "Mathematics" },
    { name: "Mrs. Sharma", subject: "Science" },
    { name: "Mr. Verma", subject: "English" },
  ]);

  const [notices, setNotices] = useState([
    "School Annual Function on Friday",
    "Summer Vacation Starts from June 10",
    "Board Exam Preparation Classes Active",
  ]);

  const [gallery, setGallery] = useState([
    "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    "https://images.unsplash.com/photo-1588072432836-e10032774350",
  ]);

  const [achievements, setAchievements] = useState([
    "Science Fair Winner",
    "District Sports Champion",
    "Best School Award",
  ]);

  const [toppers, setToppers] = useState([
    { name: "Priya Singh", class: "12th", percentage: 98.5 },
    { name: "Arjun Patel", class: "10th", percentage: 97.2 },
    { name: "Neha Gupta", class: "9th", percentage: 96.8 },
  ]);

  const [schoolTeachers, setSchoolTeachers] = useState([
    { name: "Dr. Rajesh Kumar", designation: "Principal", experience: "20 years" },
    { name: "Mrs. Priya Sharma", designation: "Vice Principal", experience: "15 years" },
    { name: "Mr. Vikram Singh", designation: "Head of Science", experience: "12 years" },
  ]);

  const [clubs, setClubs] = useState([
    { name: "Debate Club", members: 45, head: "Aditya Verma" },
    { name: "Science Club", members: 38, head: "Sophia Patel" },
    { name: "Sports Club", members: 60, head: "Rohit Sharma" },
    { name: "Art & Culture", members: 32, head: "Priya Nair" },
  ]);

  const [houses, setHouses] = useState([
    { name: "Red House", color: "bg-red-500", points: 450 },
    { name: "Blue House", color: "bg-blue-500", points: 480 },
    { name: "Green House", color: "bg-green-500", points: 420 },
    { name: "Yellow House", color: "bg-yellow-500", points: 460 },
  ]);

  const [visitorCount, setVisitorCount] = useState(0);

  const [resources, setResources] = useState([
    { title: "Mathematics Guide", subject: "Math", downloads: 245 },
    { title: "Science Lab Manual", subject: "Science", downloads: 189 },
    { title: "English Literature", subject: "English", downloads: 156 },
    { title: "History Notes", subject: "History", downloads: 134 },
  ]);

  useEffect(() => {
    let count = localStorage.getItem("visitorCount");
    const newCount = count ? parseInt(count) + 1 : 1;
    localStorage.setItem("visitorCount", String(newCount));
    setVisitorCount(newCount);
  }, []);

  const enterWebsite = () => {
    if (access === "1467") {
      setPage("visitor");
    } else if (access === "2387") {
      setPage("admin");
    } else if (access === "3456") {
      setPage("resources");
    } else {
      alert("Invalid Access Code");
    }
  };

  const sendMessage = () => {
    if (!message) return;
    setChatMessages([
      ...chatMessages,
      {
        id: Date.now(),
        user: "Visitor",
        text: message,
      },
    ]);
    setMessage("");
  };

  const deleteMessage = (id: number) => {
    setChatMessages(chatMessages.filter((msg) => msg.id !== id));
  };

  const addNotice = () => {
    const text = prompt("Enter Notice");
    if (text) setNotices([text, ...notices]);
  };

  const addStudent = () => {
    const name = prompt("Student Name");
    const cls = prompt("Class");
    if (name && cls) {
      setStudents([...students, { name, class: cls }]);
    }
  };

  const addTeacher = () => {
    const name = prompt("Teacher Name");
    const subject = prompt("Subject");
    if (name && subject) {
      setTeachers([...teachers, { name, subject }]);
    }
  };

  const deleteStudent = (index: number) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  const deleteTeacher = (index: number) => {
    setTeachers(teachers.filter((_, i) => i !== index));
  };

  const deleteNotice = (index: number) => {
    setNotices(notices.filter((_, i) => i !== index));
  };

  const deleteGalleryImage = (index: number) => {
    setGallery(gallery.filter((_, i) => i !== index));
    setSelectedImagesToDelete(selectedImagesToDelete.filter(i => i !== index));
  };

  const toggleImageSelection = (index: number) => {
    if (selectedImagesToDelete.includes(index)) {
      setSelectedImagesToDelete(selectedImagesToDelete.filter(i => i !== index));
    } else {
      setSelectedImagesToDelete([...selectedImagesToDelete, index]);
    }
  };

  const deleteSelectedImages = () => {
    if (selectedImagesToDelete.length === 0) {
      alert("Please select images to delete");
      return;
    }
    setGallery(gallery.filter((_, i) => !selectedImagesToDelete.includes(i)));
    setSelectedImagesToDelete([]);
  };

  const selectAllImages = () => {
    if (selectedImagesToDelete.length === gallery.length) {
      setSelectedImagesToDelete([]);
    } else {
      setSelectedImagesToDelete(gallery.map((_, i) => i));
    }
  };

  const deleteAchievement = (index: number) => {
    setAchievements(achievements.filter((_, i) => i !== index));
  };

  const deleteTopper = (index: number) => {
    setToppers(toppers.filter((_, i) => i !== index));
  };

  const deleteSchoolTeacher = (index: number) => {
    setSchoolTeachers(schoolTeachers.filter((_, i) => i !== index));
  };

  const deleteClub = (index: number) => {
    setClubs(clubs.filter((_, i) => i !== index));
  };

  const deleteHouse = (index: number) => {
    setHouses(houses.filter((_, i) => i !== index));
  };

  const addTopper = () => {
    const name = prompt("Topper Name");
    const cls = prompt("Class");
    const percentage = prompt("Percentage");
    if (name && cls && percentage) {
      setToppers([...toppers, { name, class: cls, percentage: parseFloat(percentage) }]);
    }
  };

  const addSchoolTeacher = () => {
    const name = prompt("Teacher Name");
    const designation = prompt("Designation");
    const experience = prompt("Experience");
    if (name && designation && experience) {
      setSchoolTeachers([...schoolTeachers, { name, designation, experience }]);
    }
  };

  const addClub = () => {
    const name = prompt("Club Name");
    const members = prompt("Number of Members");
    const head = prompt("Club Head Name");
    if (name && members && head) {
      setClubs([...clubs, { name, members: parseInt(members), head }]);
    }
  };

  const addHouse = () => {
    const name = prompt("House Name");
    const points = prompt("House Points");
    if (name && points) {
      setHouses([...houses, { name, color: "bg-purple-500", points: parseInt(points) }]);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogo(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const theme = dark
    ? "bg-gray-950 text-white"
    : "bg-gradient-to-br from-blue-50 to-white text-gray-900";

  const menuItems = [
    { icon: <Home size={18} />, name: "Home" },
    { icon: <Bell size={18} />, name: "Notices" },
    { icon: <Image size={18} />, name: "Gallery" },
    { icon: <Trophy size={18} />, name: "Achievements" },
    { icon: <Star size={18} />, name: "Toppers" },
    { icon: <Award size={18} />, name: "Teachers" },
    { icon: <Users2 size={18} />, name: "Clubs" },
    { icon: <Building2 size={18} />, name: "Houses" },
    { icon: <Users size={18} />, name: "Students" },
    { icon: <GraduationCap size={18} />, name: "Staff" },
    { icon: <MessageCircle size={18} />, name: "Chat" },
  ];

  const resourceMenuItems = [
    { icon: <Home size={18} />, name: "Home" },
    { icon: <BookOpen size={18} />, name: "Resources" },
    { icon: <MessageCircle size={18} />, name: "Chat" },
  ];

  if (page === "entry") {
    return (
      <TooltipProvider>
        <Toaster />
        <div
          className={`min-h-screen flex items-center justify-center p-6 ${theme}`}
        >
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-10 max-w-md w-full text-center">
            <div className="flex justify-center mb-4">
              {logo ? (
                <img src={logo} alt="School Logo" className="w-20 h-20 rounded-full object-cover" />
              ) : (
                <ShieldCheck className="text-blue-500" size={70} />
              )}
            </div>

            <h1 className="text-3xl font-bold mb-2">
              PM SHRI GMSSS SARKAGHAT
            </h1>

            <p className="text-sm opacity-80 mb-6">
              Modern School Management Portal
            </p>

            <input
              type="password"
              placeholder="Enter Access Code"
              className="w-full p-4 rounded-xl border border-blue-200 outline-none mb-5 text-black"
              value={access}
              onChange={(e) => setAccess(e.target.value)}
            />

            <button
              onClick={enterWebsite}
              className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white py-4 rounded-xl font-semibold shadow-lg"
            >
              Enter Portal
            </button>

            <div className="mt-8 text-xs opacity-60 space-y-1">
              <p>Demo Access Codes:</p>
              <p>Visitor: 1467 | Resources: 3456</p>
            </div>

            <div className="mt-5 text-sm opacity-70">
              Secure School Access System
            </div>
          </div>
        </div>
      </TooltipProvider>
    );
  }

  const isAdmin = page === "admin";
  const isResources = page === "resources";
  const currentMenuItems = isResources ? resourceMenuItems : menuItems;

  return (
    <TooltipProvider>
      <Toaster />
      <div className={`min-h-screen flex ${theme}`}>
        {/* Sidebar */}
        <div
          className={`fixed lg:relative z-50 ${
            sidebar ? "left-0" : "-left-72"
          } lg:left-0 transition-all duration-300 w-72 min-h-screen bg-blue-900 text-white p-5 overflow-y-auto`}
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-bold text-xl">School Portal</h2>

            <button className="lg:hidden" onClick={() => setSidebar(false)}>
              <X />
            </button>
          </div>

          <div className="space-y-3">
            {currentMenuItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-700 cursor-pointer transition-all"
              >
                {item.icon}
                <span>{item.name}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-blue-800 p-4 rounded-2xl">
            <p className="text-sm">Visitor Count</p>
            <h1 className="text-3xl font-bold">{visitorCount}</h1>
          </div>

          <button
            onClick={() => setPage("entry")}
            className="mt-8 w-full bg-red-600 hover:bg-red-700 transition-all text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {/* Main */}
        <div className="flex-1 p-4 md:p-7 overflow-y-auto">
          {/* Topbar */}
          <div className="flex justify-between items-center mb-7">
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden"
                onClick={() => setSidebar(true)}
              >
                <Menu />
              </button>

              <h1 className="text-2xl md:text-4xl font-bold">
                PM SHRI GMSSS SARKAGHAT
              </h1>
            </div>

            <button
              onClick={() => setDark(!dark)}
              className="bg-blue-600 text-white p-3 rounded-xl"
            >
              {dark ? <Sun /> : <Moon />}
            </button>
          </div>

          {/* Logo Upload - Admin Only */}
          {isAdmin && (
            <div className="rounded-3xl bg-gradient-to-r from-purple-700 to-purple-500 text-white p-6 shadow-2xl mb-8">
              <div className="flex items-center gap-4">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                  <div className="bg-white/20 hover:bg-white/30 transition-all p-4 rounded-xl flex items-center gap-2">
                    <Upload size={20} />
                    <span>Upload School Logo</span>
                  </div>
                </label>
                {logo && <span className="text-sm opacity-90">✓ Logo uploaded</span>}
              </div>
            </div>
          )}

          {/* Hero Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-blue-700 to-blue-500 text-white p-10 shadow-2xl mb-8 relative overflow-hidden">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Welcome to School Management Portal
              </h1>

              <p className="opacity-90 text-lg">
                Smart education system with notices, gallery, achievements,
                students list, teachers list, chat section, and real-time updates.
              </p>
            </div>
          </div>

          {/* Analytics - Admin Only */}
          {isAdmin && (
            <div className="grid md:grid-cols-4 gap-5 mb-8">
              <Card title="Students" value={students.length} />
              <Card title="Staff" value={teachers.length} />
              <Card title="Messages" value={chatMessages.length} />
              <Card title="Notices" value={notices.length} />
            </div>
          )}

          {/* Notices */}
          <Section title="Notice Board & Announcements" icon={<Bell />}>
            {isAdmin && (
              <button
                onClick={addNotice}
                className="mb-4 flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl"
              >
                <Plus size={16} />
                Add Notice
              </button>
            )}

            <div className="space-y-4">
              {notices.map((notice, index) => (
                <div
                  key={index}
                  className="p-4 rounded-2xl bg-white dark:bg-gray-900 shadow flex justify-between items-center"
                >
                  <span>📢 {notice}</span>
                  {isAdmin && (
                    <button
                      onClick={() => deleteNotice(index)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg flex items-center gap-2 transition-all"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          </Section>

          {/* Gallery */}
          <Section title="School Gallery" icon={<Image />}>
            {isAdmin && (
              <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-2xl border border-blue-200 dark:border-blue-800">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg">Delete Images</h3>
                    <span className="text-sm opacity-70">{selectedImagesToDelete.length} selected</span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={selectAllImages}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all text-sm"
                    >
                      {selectedImagesToDelete.length === gallery.length ? "Deselect All" : "Select All"}
                    </button>
                    {selectedImagesToDelete.length > 0 && (
                      <button
                        onClick={deleteSelectedImages}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all text-sm"
                      >
                        <Trash2 size={16} />
                        Delete Selected ({selectedImagesToDelete.length})
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-3 gap-5">
              {gallery.map((img, index) => (
                <div
                  key={index}
                  className={`overflow-hidden rounded-3xl shadow-xl hover:scale-105 transition-all relative group cursor-pointer ${
                    isAdmin && selectedImagesToDelete.includes(index) ? "ring-4 ring-red-500" : ""
                  }`}
                  onClick={() => isAdmin && toggleImageSelection(index)}
                >
                  <img
                    src={img}
                    alt="school"
                    className="w-full h-64 object-cover"
                  />
                  {isAdmin && selectedImagesToDelete.includes(index) && (
                    <div className="absolute inset-0 bg-red-500/30 flex items-center justify-center">
                      <div className="bg-red-600 text-white p-3 rounded-full">
                        ✓
                      </div>
                    </div>
                  )}
                  {isAdmin && !selectedImagesToDelete.includes(index) && (
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteGalleryImage(index);
                        }}
                        className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg flex items-center gap-2 transition-all"
                      >
                        <Trash2 size={20} />
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {isAdmin && (
              <label className="mt-5 inline-block cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    const files = e.currentTarget.files;
                    if (files) {
                      Array.from(files).forEach((file) => {
                        const reader = new FileReader();
                        reader.onload = (event) => {
                          setGallery([...gallery, event.target?.result as string]);
                        };
                        reader.readAsDataURL(file);
                      });
                    }
                  }}
                  className="hidden"
                />
                <div className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 transition-all">
                  <Upload size={18} />
                  Upload Images
                </div>
              </label>
            )}
          </Section>

          {/* Achievements */}
          <Section title="Achievements" icon={<Trophy />}>
            {isAdmin && (
              <button
                onClick={() => {
                  const achievement = prompt("Enter Achievement");
                  if (achievement) setAchievements([achievement, ...achievements]);
                }}
                className="mb-4 flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl"
              >
                <Plus size={16} />
                Add Achievement
              </button>
            )}

            <div className="grid md:grid-cols-3 gap-5">
              {achievements.map((item, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-br from-yellow-100 to-yellow-50 p-6 rounded-3xl shadow-lg flex flex-col justify-between"
                >
                  <span>🏆 {item}</span>
                  {isAdmin && (
                    <button
                      onClick={() => deleteAchievement(i)}
                      className="mt-4 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-2 transition-all text-sm"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          </Section>

          {/* Toppers Corner */}
          <Section title="🌟 Toppers Corner" icon={<Star />}>
            {isAdmin && (
              <button
                onClick={addTopper}
                className="mb-4 flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl"
              >
                <Plus size={16} />
                Add Topper
              </button>
            )}

            <div className="grid md:grid-cols-3 gap-5">
              {toppers.map((topper, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-amber-100 to-amber-50 p-6 rounded-3xl shadow-lg flex flex-col justify-between border-2 border-amber-300"
                >
                  <div>
                    <h3 className="font-bold text-lg text-amber-900">{topper.name}</h3>
                    <p className="text-sm text-amber-800">Class: {topper.class}</p>
                    <p className="text-sm font-bold text-amber-900 mt-2">Percentage: {topper.percentage}%</p>
                  </div>
                  {isAdmin && (
                    <button
                      onClick={() => deleteTopper(index)}
                      className="mt-4 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-2 transition-all text-sm"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          </Section>

          {/* School Teachers Corner */}
          <Section title="👨‍🏫 School Teachers Corner" icon={<Award />}>
            {isAdmin && (
              <button
                onClick={addSchoolTeacher}
                className="mb-4 flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl"
              >
                <Plus size={16} />
                Add Teacher
              </button>
            )}

            <div className="grid md:grid-cols-3 gap-5">
              {schoolTeachers.map((teacher, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-100 to-blue-50 p-6 rounded-3xl shadow-lg flex flex-col justify-between border-2 border-blue-300"
                >
                  <div>
                    <h3 className="font-bold text-lg text-blue-900">{teacher.name}</h3>
                    <p className="text-sm text-blue-800">Designation: {teacher.designation}</p>
                    <p className="text-sm text-blue-800">Experience: {teacher.experience}</p>
                  </div>
                  {isAdmin && (
                    <button
                      onClick={() => deleteSchoolTeacher(index)}
                      className="mt-4 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-2 transition-all text-sm"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          </Section>

          {/* School Clubs */}
          <Section title="🎭 School Clubs" icon={<Users2 />}>
            {isAdmin && (
              <button
                onClick={addClub}
                className="mb-4 flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl"
              >
                <Plus size={16} />
                Add Club
              </button>
            )}

            <div className="grid md:grid-cols-2 gap-5">
              {clubs.map((club, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-pink-100 to-pink-50 p-6 rounded-3xl shadow-lg flex flex-col justify-between border-2 border-pink-300"
                >
                  <div>
                    <h3 className="font-bold text-lg text-pink-900">{club.name}</h3>
                    <p className="text-sm text-pink-800">Members: {club.members}</p>
                    <p className="text-sm text-pink-800">Club Head: {club.head}</p>
                  </div>
                  {isAdmin && (
                    <button
                      onClick={() => deleteClub(index)}
                      className="mt-4 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-2 transition-all text-sm"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          </Section>

          {/* School Houses */}
          <Section title="🏠 School Houses" icon={<Building2 />}>
            {isAdmin && (
              <button
                onClick={addHouse}
                className="mb-4 flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl"
              >
                <Plus size={16} />
                Add House
              </button>
            )}

            <div className="grid md:grid-cols-4 gap-5">
              {houses.map((house, index) => (
                <div
                  key={index}
                  className={`${house.color} text-white p-6 rounded-3xl shadow-lg flex flex-col justify-between`}
                >
                  <div>
                    <h3 className="font-bold text-lg">{house.name}</h3>
                    <p className="text-2xl font-bold mt-2">{house.points} Points</p>
                  </div>
                  {isAdmin && (
                    <button
                      onClick={() => deleteHouse(index)}
                      className="mt-4 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-2 transition-all text-sm"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          </Section>

          {/* Students */}
          <Section title="Students List" icon={<Users />}>
            {isAdmin && (
              <button
                onClick={addStudent}
                className="mb-4 bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2"
              >
                <Plus size={16} />
                Add Student
              </button>
            )}

            <div className="flex items-center gap-3 bg-white dark:bg-gray-900 p-3 rounded-2xl mb-5 shadow">
              <Search />
              <input
                placeholder="Search students..."
                className="outline-none bg-transparent w-full"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {students.map((student, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-900 p-5 rounded-3xl shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-bold text-lg">{student.name}</h3>
                    <p>Class: {student.class}</p>
                  </div>
                  {isAdmin && (
                    <button
                      onClick={() => deleteStudent(index)}
                      className="mt-4 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-2 transition-all"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          </Section>

          {/* Staff */}
          <Section title="Staff List" icon={<GraduationCap />}>
            {isAdmin && (
              <button
                onClick={addTeacher}
                className="mb-4 bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2"
              >
                <Plus size={16} />
                Add Staff
              </button>
            )}

            <div className="grid md:grid-cols-3 gap-5">
              {teachers.map((teacher, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-900 p-5 rounded-3xl shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-bold text-lg">{teacher.name}</h3>
                    <p>{teacher.subject}</p>
                  </div>
                  {isAdmin && (
                    <button
                      onClick={() => deleteTeacher(index)}
                      className="mt-4 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-2 transition-all"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          </Section>

          {/* Resources Section - Only for Resources Page */}
          {isResources && (
            <Section title="Educational Resources" icon={<BookOpen />}>
              <div className="grid md:grid-cols-2 gap-5">
                {resources.map((resource, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-lg hover:shadow-xl transition-all"
                  >
                    <h3 className="font-bold text-lg mb-2">{resource.title}</h3>
                    <p className="text-sm opacity-70 mb-3">
                      Subject: {resource.subject}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs bg-blue-100 dark:bg-blue-900 px-3 py-1 rounded-full">
                        {resource.downloads} downloads
                      </span>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-all">
                        Download
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Chat */}
          <Section title="School Chat Section" icon={<MessageCircle />}>
            <div className="bg-white dark:bg-gray-900 p-5 rounded-3xl shadow-xl">
              <div className="h-72 overflow-y-auto space-y-3 mb-5">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="bg-blue-50 dark:bg-gray-800 p-3 rounded-2xl flex justify-between items-center"
                  >
                    <div>
                      <strong>{msg.user}: </strong>
                      {msg.text}
                    </div>

                    {isAdmin && (
                      <button
                        onClick={() => deleteMessage(msg.id)}
                        className="text-red-500"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type message..."
                  className="flex-1 p-3 rounded-xl border outline-none text-black"
                />

                <button
                  onClick={sendMessage}
                  className="bg-blue-600 text-white px-6 rounded-xl"
                >
                  Send
                </button>
              </div>
            </div>
          </Section>

          {/* Footer */}
          <div className="mt-12 text-center opacity-70">
            © 2026 PM SHRI GMSSS SARKAGHAT • Smart School Management System
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-5">
        <div className="bg-blue-600 text-white p-3 rounded-xl">
          {icon}
        </div>

        <h2 className="text-2xl font-bold">{title}</h2>
      </div>

      {children}
    </div>
  );
}

function Card({ title, value }: { title: string; value: number }) {
  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-xl">
      <h3 className="opacity-70">{title}</h3>
      <h1 className="text-4xl font-bold mt-2">{value}</h1>
    </div>
  );
}
