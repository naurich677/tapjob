import { useState } from 'react'
import {
  Search, MapPin, Clock, Heart, Briefcase,
  User, Home, BookmarkCheck, Star, ChevronRight, Filter,
  Zap, Package, Truck, UtensilsCrossed, Paintbrush, Wrench,
  Baby, Dog, Flame, X, Check,
  Settings, Bell, LogOut, Edit3, Phone, Mail, Award, TrendingUp,
  Sparkles, ArrowRight, Shield, BadgeCheck, CircleDollarSign,
  Building2, GraduationCap, ShoppingCart
} from 'lucide-react'

// ============ KZ DATA ============
const CATEGORIES = [
  { id: 'all', name: 'Барлығы', icon: Flame, color: '#00D2BE', bg: '#00D2BE' },
  { id: 'delivery', name: 'Жеткізу', icon: Truck, color: '#3B82F6', bg: '#3B82F6' },
  { id: 'food', name: 'Тамақ', icon: UtensilsCrossed, color: '#EF4444', bg: '#EF4444' },
  { id: 'repair', name: 'Жөндеу', icon: Wrench, color: '#A855F7', bg: '#A855F7' },
  { id: 'cleaning', name: 'Тазалау', icon: Paintbrush, color: '#10B981', bg: '#10B981' },
  { id: 'moving', name: 'Жүкшілер', icon: Package, color: '#F59E0B', bg: '#F59E0B' },
  { id: 'babysit', name: 'Бала бағу', icon: Baby, color: '#EC4899', bg: '#EC4899' },
  { id: 'retail', name: 'Сауда', icon: ShoppingCart, color: '#6366F1', bg: '#6366F1' },
]

const JOBS = [
  {
    id: 1, title: 'Курьер Glovo', company: 'Glovo Казахстан', category: 'delivery',
    pay: '8 000–15 000 ₸/күн', location: 'Алматы, Центр', time: 'Еркін кесте',
    urgent: true, rating: 4.7, reviews: 342,
    description: 'Тапсырыстарды велосипед немесе самокатпен жеткізу. Еркін кесте, күнделікті төлем. Glovo қосымшасы арқылы жұмыс.',
    tags: ['Күнделікті төлем', 'Еркін кесте']
  },
  {
    id: 2, title: 'Промоутер Mega Center', company: 'BrandPromo KZ', category: 'food',
    pay: '5 000 ₸/смена', location: 'Алматы, Mega Park', time: '4-6 сағат',
    urgent: false, rating: 4.3, reviews: 128,
    description: 'Сауда орталығында парақшалар мен промо-материалдар тарату. Тәжірибе талап етілмейді.',
    tags: ['Тәжірибесіз', 'Күнделікті төлем']
  },
  {
    id: 3, title: 'Жиһаз құрастырушы', company: 'IKEA Астана', category: 'repair',
    pay: '12 000–18 000 ₸/тапсырыс', location: 'Астана', time: 'Тапсырыс бойынша',
    urgent: true, rating: 4.9, reviews: 567,
    description: 'Тұтынушылардың үйінде IKEA жиһазын құрастыру. Құралдар беріледі. Жоғары табыс.',
    tags: ['1 жыл тәжірибе', 'Жоғары табыс']
  },
  {
    id: 4, title: 'Пәтерлерді тазалау', company: 'CleanHome KZ', category: 'cleaning',
    pay: '7 000–12 000 ₸/тазалау', location: 'Алматы', time: '3-4 сағат',
    urgent: false, rating: 4.6, reviews: 231,
    description: 'Пәтерлерді жалпы және қолдау тазалау. Барлық тазалау құралдары беріледі.',
    tags: ['Құралдар бар', 'Икемді']
  },
  {
    id: 5, title: 'Жүк тасушы', company: 'Көшіп-Қон KZ', category: 'moving',
    pay: '10 000–16 000 ₸/смена', location: 'Астана', time: 'Тапсырыс бойынша',
    urgent: true, rating: 4.4, reviews: 189,
    description: 'Көшу кезінде көмек: жүктеу, түсіру, жиһаз тасымалдау. Бірден төлем.',
    tags: ['Физикалық жұмыс', 'Бірден төлем']
  },
  {
    id: 6, title: 'Бала күтуші', company: 'NannyKZ', category: 'babysit',
    pay: '2 500 ₸/сағат', location: 'Алматы, Бостандық', time: 'Демалыс күндері',
    urgent: false, rating: 4.8, reviews: 94,
    description: '3-7 жастағы балаларды демалыс күндері бағу. Ойын және серуен.',
    tags: ['Балалармен тәжірибе', 'Демалыс']
  },
  {
    id: 7, title: 'Kaspi жеткізуші', company: 'Kaspi.kz', category: 'delivery',
    pay: '12 000–20 000 ₸/күн', location: 'Алматы', time: 'Толық күн',
    urgent: true, rating: 4.5, reviews: 823,
    description: 'Kaspi тапсырыстарын жеке автокөлікпен жеткізу. Қала бойынша маршруттар.',
    tags: ['Жеке авто', 'Жоғары табыс']
  },
  {
    id: 8, title: 'Wolt курьері', company: 'Wolt KZ', category: 'delivery',
    pay: '7 000–14 000 ₸/күн', location: 'Астана, Центр', time: 'Еркін кесте',
    urgent: false, rating: 4.6, reviews: 456,
    description: 'Wolt қосымшасы арқылы тамақ жеткізу. Велосипед немесе авто.',
    tags: ['Еркін кесте', 'Бонустар']
  },
  {
    id: 9, title: 'Құрылыс жұмысшысы', company: 'BI Group', category: 'repair',
    pay: '10 000 ₸/күн', location: 'Астана, Expo', time: '8 сағат',
    urgent: false, rating: 4.2, reviews: 167,
    description: 'Құрылыс нысандарындағы қосалқы жұмыстар. BI Group жобалары.',
    tags: ['Физикалық жұмыс', 'Тұрақты']
  },
  {
    id: 10, title: 'Magnum кассир', company: 'Magnum Cash&Carry', category: 'retail',
    pay: '6 000 ₸/смена', location: 'Шымкент', time: '8 сағат',
    urgent: false, rating: 4.1, reviews: 312,
    description: 'Magnum дүкенінде кассир-сатушы. Тәжірибесіз кандидаттар қабылданады.',
    tags: ['Тәжірибесіз', 'Тұрақты жұмыс']
  },
  {
    id: 11, title: 'Яндекс Go курьері', company: 'Яндекс Казахстан', category: 'delivery',
    pay: '9 000–16 000 ₸/күн', location: 'Алматы', time: 'Еркін кесте',
    urgent: true, rating: 4.4, reviews: 678,
    description: 'Яндекс Go арқылы тамақ және тауар жеткізу. Күнделікті төлем.',
    tags: ['Күнделікті төлем', 'Бонустар бар']
  },
  {
    id: 12, title: 'Арбайт дүкен консультант', company: 'Arbuz.kz', category: 'retail',
    pay: '5 500 ₸/смена', location: 'Алматы, Розыбакиева', time: '6 сағат',
    urgent: false, rating: 4.3, reviews: 89,
    description: 'Arbuz.kz дүкенінде тауарларды іріктеу және тұтынушыларға кеңес беру.',
    tags: ['Жас мамандар', 'Икемді кесте']
  },
]

const USER_PROFILE = {
  name: 'Арман Сәрсенов',
  phone: '+7 (747) 123-45-67',
  email: 'arman@mail.kz',
  city: 'Алматы',
  rating: 4.8,
  completedJobs: 47,
  earnings: '856 400 ₸',
  skills: ['Жеткізу', 'Жүк тасу', 'Жиһаз құрастыру', 'Жөндеу'],
  joined: 'Наурыз 2025',
  verified: true
}

// ============ COMPONENTS ============

function BottomNav({ active, setActive }) {
  const items = [
    { id: 'home', label: 'Басты', icon: Home },
    { id: 'search', label: 'Іздеу', icon: Search },
    { id: 'saved', label: 'Таңдау', icon: Heart },
    { id: 'profile', label: 'Профиль', icon: User },
  ]

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="mx-3 mb-2 rounded-2xl bg-[#1a1a2e]/95 backdrop-blur-xl border border-white/[0.06] shadow-2xl">
        <div className="flex items-center justify-around py-2">
          {items.map(item => {
            const Icon = item.icon
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className="flex flex-col items-center gap-0.5 py-1 px-5 transition-all duration-300"
              >
                <div className={`relative p-2 rounded-2xl transition-all duration-300 ${
                  isActive ? 'bg-[#00D2BE]/15' : ''
                }`}>
                  <Icon
                    size={21}
                    strokeWidth={isActive ? 2.5 : 1.6}
                    className={`transition-colors duration-300 ${isActive ? 'text-[#00D2BE]' : 'text-gray-500'}`}
                  />
                  {isActive && (
                    <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#00D2BE]" />
                  )}
                </div>
                <span className={`text-[10px] font-semibold transition-colors duration-300 ${
                  isActive ? 'text-[#00D2BE]' : 'text-gray-500'
                }`}>
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

function CategoryPills({ selected, onSelect }) {
  return (
    <div className="flex gap-2.5 overflow-x-auto no-scrollbar px-5 py-3">
      {CATEGORIES.map(cat => {
        const Icon = cat.icon
        const isActive = selected === cat.id
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`flex flex-col items-center gap-1.5 px-1 py-1.5 min-w-[60px] transition-all duration-300 shrink-0`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
              isActive ? 'scale-110 shadow-lg' : 'bg-white/[0.05]'
            }`}
              style={isActive ? {
                background: `linear-gradient(135deg, ${cat.color}, ${cat.color}99)`,
                boxShadow: `0 8px 24px ${cat.color}30`
              } : {}}>
              <Icon size={20} className={isActive ? 'text-white' : 'text-gray-400'} />
            </div>
            <span className={`text-[10px] font-bold transition-colors ${
              isActive ? 'text-white' : 'text-gray-500'
            }`}>
              {cat.name}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function JobCard({ job, onOpen, onToggleSave, saved, index = 0 }) {
  const cat = CATEGORIES.find(c => c.id === job.category)

  return (
    <div
      className="card-enter bg-[#1a1a2e]/60 backdrop-blur-sm rounded-2xl p-4 border border-white/[0.05] active:scale-[0.98] transition-transform duration-150 relative overflow-hidden"
      style={{ animationDelay: `${index * 60}ms` }}
      onClick={() => onOpen(job)}
    >
      {/* Subtle gradient accent */}
      <div className="absolute top-0 left-0 w-1 h-full rounded-r-full" style={{ background: cat?.color }} />

      <div className="flex items-start justify-between mb-3 pl-2">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: `${cat?.color}15` }}>
            {cat && <cat.icon size={20} style={{ color: cat.color }} />}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-white text-[15px] leading-tight">{job.title}</h3>
              {job.urgent && (
                <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-amber-500/15 text-amber-400">
                  <Zap size={9} className="fill-amber-400" /> HOT
                </span>
              )}
            </div>
            <p className="text-gray-500 text-xs mt-0.5 font-medium">{job.company}</p>
          </div>
        </div>
        <button
          onClick={e => { e.stopPropagation(); onToggleSave(job.id) }}
          className="p-1.5 -mr-1 -mt-0.5"
        >
          <Heart
            size={18}
            className={`transition-all duration-300 ${saved ? 'text-rose-400 fill-rose-400 scale-110' : 'text-gray-600'}`}
            strokeWidth={2}
          />
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3 pl-2">
        {job.tags.map(tag => (
          <span key={tag} className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white/[0.05] text-gray-400">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pl-2">
        <div className="flex items-center gap-3 text-[11px] text-gray-500">
          <span className="flex items-center gap-1">
            <MapPin size={12} /> {job.location.split(',')[0]}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} /> {job.time}
          </span>
          <span className="flex items-center gap-1">
            <Star size={12} className="text-amber-400 fill-amber-400" /> {job.rating}
          </span>
        </div>
        <span className="font-extrabold text-[13px] text-[#00D2BE]">{job.pay}</span>
      </div>
    </div>
  )
}

function JobDetail({ job, onClose, saved, onToggleSave }) {
  const cat = CATEGORIES.find(c => c.id === job.category)
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md overlay-enter" />
      <div
        className="relative bg-[#12121e] rounded-t-[28px] w-full max-w-[480px] max-h-[88vh] overflow-y-auto sheet-enter border-t border-white/[0.08]"
        onClick={e => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1 sticky top-0 bg-[#12121e] z-10">
          <div className="w-9 h-1 rounded-full bg-white/10" />
        </div>

        <div className="px-5 pt-3 pb-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ background: `${cat?.color}15` }}>
                {cat && <cat.icon size={26} style={{ color: cat.color }} />}
              </div>
              <div>
                <h2 className="font-extrabold text-xl text-white leading-tight">{job.title}</h2>
                <p className="text-gray-500 text-sm font-medium">{job.company}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/10 transition-colors">
              <X size={18} className="text-gray-400" />
            </button>
          </div>

          {/* Rating bar */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10">
              <Star size={14} className="text-amber-400 fill-amber-400" />
              <span className="font-bold text-sm text-amber-400">{job.rating}</span>
              <span className="text-gray-500 text-xs">({job.reviews})</span>
            </div>
            {job.urgent && (
              <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-500/10 text-rose-400">
                <Zap size={12} className="fill-rose-400" /> Шұғыл жинау
              </span>
            )}
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-3 gap-2.5 mb-6">
            <div className="bg-[#00D2BE]/[0.08] rounded-2xl p-3.5 text-center border border-[#00D2BE]/[0.08]">
              <CircleDollarSign size={20} className="text-[#00D2BE] mx-auto mb-1.5" />
              <p className="text-[11px] font-bold text-white">{job.pay}</p>
              <p className="text-[9px] text-gray-500 mt-0.5">Төлем</p>
            </div>
            <div className="bg-blue-500/[0.08] rounded-2xl p-3.5 text-center border border-blue-500/[0.08]">
              <MapPin size={20} className="text-blue-400 mx-auto mb-1.5" />
              <p className="text-[11px] font-bold text-white">{job.location.split(',')[0]}</p>
              <p className="text-[9px] text-gray-500 mt-0.5">Қала</p>
            </div>
            <div className="bg-purple-500/[0.08] rounded-2xl p-3.5 text-center border border-purple-500/[0.08]">
              <Clock size={20} className="text-purple-400 mx-auto mb-1.5" />
              <p className="text-[11px] font-bold text-white">{job.time}</p>
              <p className="text-[9px] text-gray-500 mt-0.5">Уақыт</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-bold text-white mb-2 text-sm">Сипаттама</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{job.description}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {job.tags.map(tag => (
              <span key={tag} className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/[0.05] text-gray-400 border border-white/[0.05]">
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => onToggleSave(job.id)}
              className={`p-4 rounded-2xl transition-all duration-300 ${
                saved ? 'bg-rose-500/15 border border-rose-500/20' : 'bg-white/[0.05] border border-white/[0.05]'
              }`}
            >
              <Heart size={22} className={saved ? 'text-rose-400 fill-rose-400' : 'text-gray-500'} />
            </button>
            <button className="flex-1 py-4 rounded-2xl font-extrabold text-white text-[15px] transition-all active:scale-[0.97] flex items-center justify-center gap-2"
              style={{
                background: `linear-gradient(135deg, ${cat?.color}, ${cat?.color}aa)`,
                boxShadow: `0 8px 30px ${cat?.color}25`
              }}>
              Жіберу
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ============ PAGES ============

function HomePage({ onOpenJob, savedJobs, onToggleSave, category, setCategory }) {
  const filtered = category === 'all' ? JOBS : JOBS.filter(j => j.category === category)
  const urgentCount = JOBS.filter(j => j.urgent).length

  return (
    <div className="page-enter pb-28">
      {/* Header with gradient mesh */}
      <div className="relative px-5 pt-6 pb-4">
        <div className="absolute top-0 left-0 w-full h-48 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-48 h-48 bg-[#00D2BE]/8 rounded-full blur-3xl" />
          <div className="absolute -top-10 right-0 w-36 h-36 bg-indigo-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 flex items-center justify-between mb-5">
          <div>
            <p className="text-gray-500 text-sm font-medium">Қайырлы күн</p>
            <h1 className="text-[26px] font-extrabold text-white leading-tight mt-0.5" style={{ fontFamily: "'Unbounded', sans-serif" }}>
              TapJob
            </h1>
          </div>
          <button className="relative w-11 h-11 rounded-2xl bg-white/[0.06] flex items-center justify-center border border-white/[0.06]">
            <Bell size={19} className="text-gray-400" />
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#00D2BE] border-2 border-[#0c0c14]" />
          </button>
        </div>

        {/* Search */}
        <div className="relative z-10 flex items-center gap-2.5 bg-white/[0.06] rounded-2xl px-4 py-3.5 border border-white/[0.06]">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Жұмыс, дағды іздеу..."
            className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-gray-600 font-medium"
          />
          <div className="w-8 h-8 rounded-xl bg-[#00D2BE] flex items-center justify-center">
            <Filter size={13} className="text-[#0c0c14]" />
          </div>
        </div>
      </div>

      {/* Urgent banner */}
      <div className="px-5 pb-3">
        <div className="relative rounded-2xl p-4 overflow-hidden" style={{
          background: 'linear-gradient(135deg, #00D2BE12, #00D2BE05)'
        }}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#00D2BE]/5 rounded-full -translate-y-12 translate-x-12 blur-xl" />
          <div className="absolute inset-0 border border-[#00D2BE]/10 rounded-2xl" />
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <Sparkles size={14} className="text-[#00D2BE]" />
                <span className="text-[10px] font-extrabold text-[#00D2BE] tracking-wider">ШҰҒЫЛ ВАКАНСИЯЛАР</span>
              </div>
              <h3 className="font-extrabold text-white text-lg">{urgentCount} ыстық ұсыныс</h3>
              <p className="text-gray-500 text-xs mt-0.5">Жұмыс берушілер сізді күтуде</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-[#00D2BE]/10 flex items-center justify-center">
              <Zap size={26} className="text-[#00D2BE] fill-[#00D2BE]/30" />
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <CategoryPills selected={category} onSelect={setCategory} />

      {/* Job list */}
      <div className="px-5 pb-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-extrabold text-white text-lg">
            {category === 'all' ? 'Барлық вакансиялар' : CATEGORIES.find(c => c.id === category)?.name}
          </h2>
          <span className="text-[11px] font-bold text-gray-500 bg-white/[0.05] px-2.5 py-1 rounded-lg">
            {filtered.length} табылды
          </span>
        </div>
        <div className="flex flex-col gap-3">
          {filtered.map((job, i) => (
            <JobCard
              key={job.id}
              job={job}
              onOpen={onOpenJob}
              saved={savedJobs.has(job.id)}
              onToggleSave={onToggleSave}
              index={i}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function SearchPage({ onOpenJob, savedJobs, onToggleSave }) {
  const [query, setQuery] = useState('')
  const [locationFilter, setLocationFilter] = useState('all')

  const locations = ['all', 'Алматы', 'Астана', 'Шымкент']
  const filtered = JOBS.filter(j => {
    const matchQuery = !query || j.title.toLowerCase().includes(query.toLowerCase()) ||
      j.company.toLowerCase().includes(query.toLowerCase()) ||
      j.description.toLowerCase().includes(query.toLowerCase())
    const matchLocation = locationFilter === 'all' || j.location.includes(locationFilter)
    return matchQuery && matchLocation
  })

  const popularSearches = ['Курьер', 'Kaspi', 'Glovo', 'Жүкшілер', 'Тазалау']

  return (
    <div className="page-enter pb-28">
      <div className="px-5 pt-6 pb-2">
        <h1 className="text-2xl font-extrabold text-white mb-4" style={{ fontFamily: "'Unbounded', sans-serif" }}>Іздеу</h1>

        <div className="flex items-center gap-2.5 bg-white/[0.06] rounded-2xl px-4 py-3.5 border border-white/[0.06] mb-3">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Лауазым, компания..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-gray-600 font-medium"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 rounded-lg bg-white/[0.06]">
              <X size={14} className="text-gray-400" />
            </button>
          )}
        </div>

        {/* Location filters */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 mb-3">
          {locations.map(loc => (
            <button
              key={loc}
              onClick={() => setLocationFilter(loc)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                locationFilter === loc
                  ? 'bg-[#00D2BE] text-[#0c0c14]'
                  : 'bg-white/[0.05] text-gray-500 border border-white/[0.05]'
              }`}
            >
              {loc === 'all' ? 'Барлық қалалар' : loc}
            </button>
          ))}
        </div>

        {/* Popular searches */}
        {!query && (
          <div className="mb-4">
            <p className="text-[11px] font-bold text-gray-500 mb-2 tracking-wider">ТАНЫМАЛ ІЗДЕУЛЕР</p>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map(s => (
                <button key={s} onClick={() => setQuery(s)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/[0.04] text-gray-400 border border-white/[0.04] hover:bg-white/[0.08] transition-colors">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="px-5 pb-4">
        <p className="text-[11px] text-gray-500 font-bold mb-3">{filtered.length} нәтиже</p>
        <div className="flex flex-col gap-3">
          {filtered.map((job, i) => (
            <JobCard key={job.id} job={job} onOpen={onOpenJob} saved={savedJobs.has(job.id)} onToggleSave={onToggleSave} index={i} />
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-2xl bg-white/[0.04] flex items-center justify-center mx-auto mb-4">
                <Search size={28} className="text-gray-600" />
              </div>
              <p className="text-gray-400 font-bold">Ештеңе табылмады</p>
              <p className="text-gray-600 text-sm mt-1">Сұранысты өзгертіп көріңіз</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function SavedPage({ onOpenJob, savedJobs, onToggleSave }) {
  const saved = JOBS.filter(j => savedJobs.has(j.id))

  return (
    <div className="page-enter pb-28">
      <div className="px-5 pt-6 pb-2">
        <h1 className="text-2xl font-extrabold text-white mb-1" style={{ fontFamily: "'Unbounded', sans-serif" }}>Таңдаулылар</h1>
        <p className="text-gray-500 text-sm mb-4 font-medium">{saved.length} сақталған вакансия</p>
      </div>

      <div className="px-5 pb-4">
        {saved.length > 0 ? (
          <div className="flex flex-col gap-3">
            {saved.map((job, i) => (
              <JobCard key={job.id} job={job} onOpen={onOpenJob} saved={true} onToggleSave={onToggleSave} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-3xl bg-rose-500/[0.08] flex items-center justify-center mx-auto mb-5">
              <Heart size={34} className="text-rose-400/40" />
            </div>
            <p className="text-white font-bold text-lg">Бос</p>
            <p className="text-gray-600 text-sm mt-1.5 max-w-[240px] mx-auto leading-relaxed">
              Вакансияны сақтау үшін жүрекшені басыңыз
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function ProfilePage() {
  const u = USER_PROFILE
  const stats = [
    { label: 'Орындалды', value: u.completedJobs, icon: Check, color: '#00D2BE' },
    { label: 'Рейтинг', value: u.rating, icon: Star, color: '#F59E0B' },
    { label: 'Табыс', value: u.earnings, icon: TrendingUp, color: '#3B82F6' },
  ]

  const menuItems = [
    { icon: Edit3, label: 'Профильді өңдеу', color: '#A855F7' },
    { icon: Briefcase, label: 'Менің өтінімдерім', color: '#3B82F6' },
    { icon: Award, label: 'Жетістіктер', color: '#F59E0B' },
    { icon: Bell, label: 'Хабарландырулар', color: '#EF4444' },
    { icon: Shield, label: 'Құпиялылық', color: '#10B981' },
    { icon: Settings, label: 'Баптаулар', color: '#6B7280' },
  ]

  return (
    <div className="page-enter pb-28">
      {/* Profile header */}
      <div className="relative px-5 pt-6 pb-8 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute -top-24 -right-24 w-56 h-56 bg-[#00D2BE]/5 rounded-full blur-3xl" />
          <div className="absolute top-20 -left-20 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <div className="w-[72px] h-[72px] rounded-2xl flex items-center justify-center text-white text-2xl font-extrabold shadow-xl"
                style={{ background: 'linear-gradient(135deg, #00D2BE, #00A89A)', fontFamily: "'Unbounded', sans-serif" }}>
                {u.name.split(' ').map(n => n[0]).join('')}
              </div>
              {u.verified && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg bg-[#00D2BE] flex items-center justify-center border-2 border-[#0c0c14]">
                  <BadgeCheck size={14} className="text-white" />
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-white">{u.name}</h1>
              </div>
              <p className="text-gray-500 text-sm font-medium">{u.joined} бастап</p>
              <div className="flex items-center gap-1.5 mt-1.5">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={12}
                    className={i <= Math.floor(u.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-700 fill-gray-700'} />
                ))}
                <span className="text-amber-400 text-xs font-bold ml-0.5">{u.rating}</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2.5">
            {stats.map(stat => (
              <div key={stat.label} className="bg-white/[0.04] backdrop-blur-sm rounded-2xl p-3.5 text-center border border-white/[0.04]">
                <stat.icon size={18} style={{ color: stat.color }} className="mx-auto mb-1.5" />
                <p className="text-white font-extrabold text-sm">{stat.value}</p>
                <p className="text-gray-500 text-[10px] font-bold mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-5">
        {/* Contacts */}
        <div className="bg-white/[0.04] rounded-2xl p-4 border border-white/[0.04] mb-4">
          <h3 className="font-bold text-white text-sm mb-3">Байланыс</h3>
          <div className="flex flex-col gap-3">
            {[
              { icon: Phone, value: u.phone, color: '#10B981', bg: '#10B981' },
              { icon: Mail, value: u.email, color: '#3B82F6', bg: '#3B82F6' },
              { icon: MapPin, value: u.city, color: '#A855F7', bg: '#A855F7' },
            ].map(item => (
              <div key={item.value} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: `${item.bg}12` }}>
                  <item.icon size={15} style={{ color: item.color }} />
                </div>
                <span className="text-sm text-gray-300 font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="bg-white/[0.04] rounded-2xl p-4 border border-white/[0.04] mb-4">
          <h3 className="font-bold text-white text-sm mb-3">Дағдылар</h3>
          <div className="flex flex-wrap gap-2">
            {u.skills.map(skill => (
              <span key={skill} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#00D2BE]/10 text-[#00D2BE] border border-[#00D2BE]/10">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Menu */}
        <div className="bg-white/[0.04] rounded-2xl border border-white/[0.04] overflow-hidden mb-4">
          {menuItems.map((item, i) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3.5 text-left active:bg-white/[0.03] transition-colors ${
                i < menuItems.length - 1 ? 'border-b border-white/[0.03]' : ''
              }`}
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `${item.color}12` }}>
                <item.icon size={16} style={{ color: item.color }} />
              </div>
              <span className="flex-1 text-sm font-semibold text-gray-300">{item.label}</span>
              <ChevronRight size={16} className="text-gray-600" />
            </button>
          ))}
        </div>

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-rose-500/[0.08] text-rose-400 font-bold text-sm mb-6 border border-rose-500/[0.08] active:bg-rose-500/15 transition-colors">
          <LogOut size={16} />
          Шығу
        </button>
      </div>
    </div>
  )
}

// ============ APP ============

export default function App() {
  const [page, setPage] = useState('home')
  const [category, setCategory] = useState('all')
  const [savedJobs, setSavedJobs] = useState(new Set())
  const [selectedJob, setSelectedJob] = useState(null)

  const toggleSave = (id) => {
    setSavedJobs(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="noise relative">
      {page === 'home' && (
        <HomePage onOpenJob={setSelectedJob} savedJobs={savedJobs} onToggleSave={toggleSave} category={category} setCategory={setCategory} />
      )}
      {page === 'search' && (
        <SearchPage onOpenJob={setSelectedJob} savedJobs={savedJobs} onToggleSave={toggleSave} />
      )}
      {page === 'saved' && (
        <SavedPage onOpenJob={setSelectedJob} savedJobs={savedJobs} onToggleSave={toggleSave} />
      )}
      {page === 'profile' && <ProfilePage />}

      {selectedJob && (
        <JobDetail
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          saved={savedJobs.has(selectedJob.id)}
          onToggleSave={toggleSave}
        />
      )}

      <BottomNav active={page} setActive={setPage} />
    </div>
  )
}
