import { useState } from 'react';
import { GraduationCap, Users, BookOpen, Award, Play, ChevronRight, Clock, CheckCircle, Lock, Star, Calendar, ExternalLink } from 'lucide-react';

interface Program {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof BookOpen;
  color: string;
  badge: string | null;
  duration: string;
  lessons: number;
  enrolled: number;
  isOpen: boolean;
}

const programs: Program[] = [
  {
    id: 'ssf',
    title: 'School of Spiritual Foundations (SSF)',
    subtitle: 'Build a strong foundation in faith',
    description: 'A comprehensive 12-week program covering the essentials of Christian living, Bible study, and spiritual growth. Founded by Bishop David Oyedepo to raise strong believers.',
    icon: BookOpen,
    color: 'from-amber-600 to-amber-800',
    badge: 'Cohort 1 - 2026',
    duration: '12 weeks',
    lessons: 48,
    enrolled: 15420,
    isOpen: true
  },
  {
    id: 'leadership',
    title: 'Leadership Academy',
    subtitle: 'Developing Kingdom leaders',
    description: 'Equip yourself with leadership skills grounded in Biblical principles for church and community impact. Learn from Bishop Oyedepo\'s 45+ years of ministry experience.',
    icon: Users,
    color: 'from-blue-600 to-blue-800',
    badge: null,
    duration: '8 weeks',
    lessons: 32,
    enrolled: 8934,
    isOpen: true
  },
  {
    id: 'bible-study',
    title: 'Winners Bible Study',
    subtitle: 'Dive deeper into the Word',
    description: 'Weekly interactive Bible study sessions designed to help you understand and apply Scripture in your daily life. Study guides and materials provided.',
    icon: BookOpen,
    color: 'from-green-600 to-green-800',
    badge: 'Weekly',
    duration: 'Ongoing',
    lessons: 52,
    enrolled: 45000,
    isOpen: true
  },
  {
    id: 'certificate',
    title: 'Certificate Program',
    subtitle: 'Official recognition of growth',
    description: 'Earn certificates for completing various discipleship programs and track your spiritual journey. Certificates are recognized across all Winners Chapel branches.',
    icon: Award,
    color: 'from-purple-600 to-purple-800',
    badge: null,
    duration: 'Varies',
    lessons: 0,
    enrolled: 12500,
    isOpen: false
  }
];

interface Course {
  id: string;
  title: string;
  progress: number;
  total: number;
  status: 'completed' | 'in-progress' | 'locked';
  thumbnail: string;
}

const myCourses: Course[] = [
  { id: '1', title: 'Understanding Your Redemption', progress: 100, total: 8, status: 'completed', thumbnail: 'from-green-600 to-green-800' },
  { id: '2', title: 'Power of the Spoken Word', progress: 75, total: 10, status: 'in-progress', thumbnail: 'from-blue-600 to-blue-800' },
  { id: '3', title: 'Walking in Divine Health', progress: 30, total: 12, status: 'in-progress', thumbnail: 'from-amber-600 to-amber-800' },
  { id: '4', title: 'Understanding Prosperity', progress: 0, total: 8, status: 'locked', thumbnail: 'from-purple-600 to-purple-800' },
  { id: '5', title: 'The Covenant of Protection', progress: 0, total: 6, status: 'locked', thumbnail: 'from-red-600 to-red-800' }
];

const upcomingClasses = [
  { title: 'SSF Live Session - The Blood Covenant', date: 'Today, 6:00 PM', instructor: 'Pastor John Akinyemi' },
  { title: 'Leadership Masterclass', date: 'Tomorrow, 5:00 PM', instructor: 'Bishop David Abioye' },
  { title: 'Bible Study - Book of Romans', date: 'Wednesday, 6:30 PM', instructor: 'Pastor Mrs Faith Oyedepo' }
];

export default function Discipleship() {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [activeTab, setActiveTab] = useState<'courses' | 'programs'>('courses');

  const completedCourses = myCourses.filter(c => c.status === 'completed').length;
  const inProgressCourses = myCourses.filter(c => c.status === 'in-progress').length;

  return (
    <div className="pt-14">
      <div className="px-4 py-3 border-b border-gray-800">
        <h1 className="text-xl font-bold">Discipleship</h1>
        <p className="text-sm text-gray-400 mt-1">Grow in faith and knowledge</p>
      </div>

      {/* Stats Overview */}
      <section className="px-4 py-4">
        <div className="bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
              <GraduationCap size={28} className="text-white" />
            </div>
            <div>
              <h2 className="font-bold text-lg">Your Learning Journey</h2>
              <p className="text-sm text-blue-200">Keep growing in the Word!</p>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/10 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold">{myCourses.length}</p>
              <p className="text-xs text-blue-200">Enrolled</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-green-400">{completedCourses}</p>
              <p className="text-xs text-blue-200">Completed</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-amber-400">{inProgressCourses}</p>
              <p className="text-xs text-blue-200">In Progress</p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Classes */}
      <section className="px-4 py-2">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold">Upcoming Classes</h2>
          <Calendar size={18} className="text-gray-400" />
        </div>
        <div className="space-y-2">
          {upcomingClasses.map((cls, index) => (
            <div key={index} className="bg-gray-900 rounded-xl p-3 flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Play size={20} className="text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{cls.title}</p>
                <p className="text-xs text-gray-400">{cls.date} - {cls.instructor}</p>
              </div>
              <button className="text-xs bg-blue-600 px-3 py-1.5 rounded-full font-medium">
                Join
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Tab Selector */}
      <div className="px-4 py-4">
        <div className="flex bg-gray-900 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('courses')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'courses' ? 'bg-blue-600 text-white' : 'text-gray-400'
            }`}
          >
            My Courses
          </button>
          <button
            onClick={() => setActiveTab('programs')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'programs' ? 'bg-blue-600 text-white' : 'text-gray-400'
            }`}
          >
            All Programs
          </button>
        </div>
      </div>

      {/* My Courses */}
      {activeTab === 'courses' && (
        <section className="px-4 pb-4">
          <div className="space-y-3">
            {myCourses.map((course) => (
              <div
                key={course.id}
                className={`bg-gray-900 rounded-xl overflow-hidden ${
                  course.status === 'locked' ? 'opacity-60' : ''
                }`}
              >
                <div className={`h-2 bg-gradient-to-r ${course.thumbnail}`} />
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold">{course.title}</h4>
                      <p className="text-xs text-gray-400 mt-1">
                        {course.total} lessons - {Math.round((course.progress / 100) * course.total)}/{course.total} completed
                      </p>
                    </div>
                    {course.status === 'completed' && (
                      <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
                    )}
                    {course.status === 'locked' && (
                      <Lock size={20} className="text-gray-500 flex-shrink-0" />
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          course.status === 'completed' ? 'bg-green-500' : 'bg-blue-600'
                        }`}
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-400 w-10">{course.progress}%</span>
                  </div>
                  
                  {course.status !== 'locked' && (
                    <button className="w-full mt-4 bg-gray-800 py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-2 hover:bg-gray-700 transition-colors">
                      <Play size={16} />
                      {course.status === 'completed' ? 'Review' : 'Continue'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* All Programs */}
      {activeTab === 'programs' && (
        <section className="px-4 pb-4">
          <div className="space-y-4">
            {programs.map((program) => {
              const Icon = program.icon;
              return (
                <button
                  key={program.id}
                  onClick={() => setSelectedProgram(program)}
                  className="w-full bg-gray-900 rounded-xl overflow-hidden text-left hover:ring-2 hover:ring-blue-500 transition-all"
                >
                  <div className={`h-28 bg-gradient-to-br ${program.color} p-4 relative`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                          <Icon size={28} className="text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold line-clamp-1">{program.title}</h3>
                          <p className="text-sm text-white/80">{program.subtitle}</p>
                        </div>
                      </div>
                    </div>
                    {program.badge && (
                      <span className="absolute top-4 right-4 bg-amber-500 text-black text-xs font-bold px-2 py-1 rounded-full">
                        {program.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-gray-400 mb-3 line-clamp-2">{program.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {program.duration}
                        </span>
                        {program.lessons > 0 && (
                          <span className="flex items-center gap-1">
                            <BookOpen size={14} />
                            {program.lessons} lessons
                          </span>
                        )}
                      </div>
                      <span className="flex items-center gap-1">
                        <Users size={14} />
                        {program.enrolled.toLocaleString()} enrolled
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Program Detail Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 bg-black/95 z-50 overflow-y-auto">
          <div className={`h-48 bg-gradient-to-br ${selectedProgram.color} relative`}>
            <button
              onClick={() => setSelectedProgram(null)}
              className="absolute top-4 left-4 p-2 bg-black/50 rounded-full"
            >
              <ChevronRight size={24} className="rotate-180" />
            </button>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h2 className="text-2xl font-bold">{selectedProgram.title}</h2>
              <p className="text-white/80 mt-1">{selectedProgram.subtitle}</p>
            </div>
          </div>

          <div className="p-6">
            {selectedProgram.badge && (
              <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-3 py-1.5 rounded-full text-sm font-medium mb-4">
                <Star size={14} />
                {selectedProgram.badge}
              </div>
            )}

            <p className="text-gray-300 leading-relaxed mb-6">{selectedProgram.description}</p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-900 rounded-xl p-4 text-center">
                <Clock size={24} className="mx-auto mb-2 text-blue-400" />
                <p className="text-sm font-medium">{selectedProgram.duration}</p>
                <p className="text-xs text-gray-400">Duration</p>
              </div>
              {selectedProgram.lessons > 0 && (
                <div className="bg-gray-900 rounded-xl p-4 text-center">
                  <BookOpen size={24} className="mx-auto mb-2 text-green-400" />
                  <p className="text-sm font-medium">{selectedProgram.lessons}</p>
                  <p className="text-xs text-gray-400">Lessons</p>
                </div>
              )}
              <div className="bg-gray-900 rounded-xl p-4 text-center">
                <Users size={24} className="mx-auto mb-2 text-amber-400" />
                <p className="text-sm font-medium">{selectedProgram.enrolled.toLocaleString()}</p>
                <p className="text-xs text-gray-400">Enrolled</p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-xl p-4 mb-6">
              <h3 className="font-bold mb-3">What You&apos;ll Learn</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Biblical foundations for Christian living</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Understanding your covenant rights in Christ</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Practical application of faith principles</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Walking in victory and dominion</span>
                </li>
              </ul>
            </div>

            {selectedProgram.isOpen ? (
              <button className="w-full bg-blue-600 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors">
                Enroll Now - Free
              </button>
            ) : (
              <button disabled className="w-full bg-gray-800 py-4 rounded-xl font-bold text-lg opacity-50 cursor-not-allowed">
                Coming Soon
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
