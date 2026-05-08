import { GraduationCap, Users, BookOpen, Award, Play, ChevronRight } from 'lucide-react';

const programs = [
  {
    title: 'School of Spiritual Foundations (SSF)',
    subtitle: 'Build a strong foundation in faith',
    description: 'A comprehensive 12-week program covering the essentials of Christian living, Bible study, and spiritual growth.',
    icon: BookOpen,
    color: 'from-amber-600 to-amber-800',
    badge: '2026 Cohort 1'
  },
  {
    title: 'Leadership Academy',
    subtitle: 'Developing Kingdom leaders',
    description: 'Equip yourself with leadership skills grounded in Biblical principles for church and community impact.',
    icon: Users,
    color: 'from-blue-600 to-blue-800',
    badge: null
  },
  {
    title: 'Bible Study Group',
    subtitle: 'Dive deeper into the Word',
    description: 'Join weekly interactive Bible study sessions designed to help you understand and apply Scripture.',
    icon: BookOpen,
    color: 'from-green-600 to-green-800',
    badge: 'Weekly'
  },
  {
    title: 'Certificate Program',
    subtitle: 'Official recognition of growth',
    description: 'Earn certificates for completing various discipleship programs and track your spiritual journey.',
    icon: Award,
    color: 'from-purple-600 to-purple-800',
    badge: null
  }
];

const courses = [
  { title: 'Understanding the Call', progress: 75, total: 8 },
  { title: 'Power of Prayer', progress: 30, total: 10 },
  { title: 'Biblical Leadership', progress: 0, total: 12 },
  { title: 'Faith Foundations', progress: 100, total: 6 }
];

export default function Discipleship() {
  return (
    <div className="pt-14">
      <div className="px-4 py-3 border-b border-gray-800">
        <h1 className="text-xl font-bold">Discipleship</h1>
      </div>

      <section className="px-4 py-4">
        <h2 className="text-lg font-bold mb-4">Your Progress</h2>
        <div className="bg-gray-900 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-2xl font-bold">4</p>
              <p className="text-sm text-gray-400">Courses Enrolled</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-green-500">2</p>
              <p className="text-sm text-gray-400">Completed</p>
            </div>
          </div>

          <div className="space-y-4">
            {courses.map((course, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">{course.title}</span>
                  {course.progress === 100 && (
                    <span className="text-green-500 text-xs">✓ Complete</span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-400 w-16">
                    {course.progress}% · {course.total} lessons
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Programs</h2>
          <button className="text-blue-500 text-sm font-medium flex items-center gap-1">
            See All <ChevronRight size={16} />
          </button>
        </div>

        <div className="space-y-4">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <div key={index} className="bg-gray-900 rounded-xl overflow-hidden">
                <div className={`h-24 bg-gradient-to-br ${program.color} p-4 relative`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Icon size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold">{program.title}</h3>
                        <p className="text-sm text-white/80">{program.subtitle}</p>
                      </div>
                    </div>
                    {program.badge && (
                      <span className="bg-amber-500 text-black text-xs font-bold px-2 py-1 rounded-full">
                        {program.badge}
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-400 mb-4">{program.description}</p>
                  <button className="w-full bg-gray-800 py-3 rounded-lg font-medium flex items-center justify-center gap-2">
                    <Play size={18} />
                    Enroll Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}