import { useState, useEffect } from 'react'
import {
  Search, MapPin, Clock, DollarSign, Heart, Briefcase,
  User, Home, BookmarkCheck, Star, ChevronRight, Filter,
  Zap, Package, Truck, UtensilsCrossed, Paintbrush, Wrench,
  Baby, Dog, Camera, ShoppingBag, Flame, X, Check,
  Settings, Bell, LogOut, Edit3, Phone, Mail, Award, TrendingUp
} from 'lucide-react'

// ============ DATA ============
const CATEGORIES = [
  { id: 'all', name: 'Все', icon: Flame, color: '#FF6B35' },
  { id: 'delivery', name: 'Доставка', icon: Truck, color: '#3B82F6' },
  { id: 'food', name: 'Еда', icon: UtensilsCrossed, color: '#EF4444' },
  { id: 'repair', name: 'Ремонт', icon: Wrench, color: '#8B5CF6' },
  { id: 'cleaning', name: 'Уборка', icon: Paintbrush, color: '#10B981' },
  { id: 'moving', name: 'Грузчики', icon: Package, color: '#F59E0B' },
  { id: 'babysit', name: 'Няня', icon: Baby, color: '#EC4899' },
  { id: 'pets', name: 'Питомцы', icon: Dog, color: '#6366F1' },
]

const JOBS = [
  {
    id: 1, title: 'Курьер на самокате', company: 'Яндекс Еда', category: 'delivery',
    pay: '1500–3000 ₽/день', location: 'Москва, Центр', time: 'Гибкий график',
    urgent: true, rating: 4.7, reviews: 234, description: 'Доставка еды на самокате. Свободный график, ежедневные выплаты.',
    tags: ['Ежедневные выплаты', 'Свой транспорт']
  },
  {
    id: 2, title: 'Промоутер в ТЦ', company: 'PromoStar', category: 'food',
    pay: '1200 ₽/смена', location: 'Москва, Авиапарк', time: '4-6 часов',
    urgent: false, rating: 4.2, reviews: 87, description: 'Раздача листовок и промо-материалов в торговом центре.',
    tags: ['Без опыта', 'Оплата в день']
  },
  {
    id: 3, title: 'Сборщик мебели IKEA', company: 'МастерДом', category: 'repair',
    pay: '2500–4000 ₽/заказ', location: 'Москва и МО', time: 'По заявкам',
    urgent: true, rating: 4.9, reviews: 412, description: 'Сборка мебели IKEA на дому у клиентов. Инструменты предоставляются.',
    tags: ['Опыт от 1 года', 'Высокий доход']
  },
  {
    id: 4, title: 'Уборка квартир', company: 'CleanPro', category: 'cleaning',
    pay: '1800–2500 ₽/уборка', location: 'Санкт-Петербург', time: '3-4 часа',
    urgent: false, rating: 4.5, reviews: 156, description: 'Генеральная и поддерживающая уборка квартир. Все средства предоставляются.',
    tags: ['Средства есть', 'Гибко']
  },
  {
    id: 5, title: 'Грузчик на переезды', company: 'ГрузовичкоФ', category: 'moving',
    pay: '2000–3500 ₽/смена', location: 'Москва', time: 'По заявкам',
    urgent: true, rating: 4.3, reviews: 298, description: 'Помощь с переездами: погрузка, разгрузка, перенос мебели.',
    tags: ['Физическая работа', 'Оплата сразу']
  },
  {
    id: 6, title: 'Няня на выходные', company: 'KidsCare', category: 'babysit',
    pay: '500 ₽/час', location: 'Москва, Тверская', time: 'Выходные',
    urgent: false, rating: 4.8, reviews: 63, description: 'Присмотр за детьми 3-7 лет на выходных. Игры и прогулки.',
    tags: ['Опыт с детьми', 'Выходные']
  },
  {
    id: 7, title: 'Выгул собак', company: 'DogWalker', category: 'pets',
    pay: '400 ₽/прогулка', location: 'Москва, Сокольники', time: 'Утро/Вечер',
    urgent: false, rating: 4.6, reviews: 178, description: 'Выгул собак в парке. 1-2 часа прогулки.',
    tags: ['Любовь к животным', 'Рядом с парком']
  },
  {
    id: 8, title: 'Курьер на авто', company: 'СДЭК', category: 'delivery',
    pay: '3000–5000 ₽/день', location: 'Москва', time: 'Полный день',
    urgent: true, rating: 4.4, reviews: 521, description: 'Доставка посылок на личном автомобиле. Маршруты по городу.',
    tags: ['Свой авто', 'Высокий доход']
  },
  {
    id: 9, title: 'Разнорабочий на стройку', company: 'СтройМастер', category: 'repair',
    pay: '2200 ₽/день', location: 'Москва, Новая Москва', time: '8 часов',
    urgent: false, rating: 4.1, reviews: 94, description: 'Подсобные работы на строительных объектах.',
    tags: ['Физическая работа', 'Стабильно']
  },
  {
    id: 10, title: 'Фотограф мероприятий', company: 'FotoEvent', category: 'food',
    pay: '5000–8000 ₽/съёмка', location: 'Москва', time: 'По записи',
    urgent: false, rating: 4.9, reviews: 45, description: 'Фотосъёмка корпоративов и частных мероприятий.',
    tags: ['Своя камера', 'Творческая работа']
  },
]

const USER_PROFILE = {
  name: 'Алексей Смирнов',
  avatar: null,
  phone: '+7 (999) 123-45-67',
  email: 'aleksey@mail.ru',
  city: 'Москва',
  rating: 4.8,
  completedJobs: 47,
  earnings: '156 400 ₽',
  skills: ['Доставка', 'Грузоперевозки', 'Сборка мебели', 'Ремонт'],
  joined: 'Март 2025'
}

// ============ COMPONENTS ============

function BottomNav({ active, setActive }) {
  const items = [
    { id: 'home', label: 'Главная', icon: Home },
    { id: 'search', label: 'Поиск', icon: Search },
    { id: 'saved', label: 'Избранное', icon: BookmarkCheck },
    { id: 'profile', label: 'Профиль', icon: User },
  ]

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white border-t border-gray-100 z-50"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="flex items-center justify-around py-1.5">
        {items.map(item => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`flex flex-col items-center gap-0.5 py-1 px-4 rounded-xl transition-all duration-200 ${
                isActive ? 'text-orange-500' : 'text-gray-400'
              }`}
            >
              <div className={`p-1.5 rounded-xl transition-all duration-200 ${
                isActive ? 'bg-orange-50 scale-110' : ''
              }`}>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              </div>
              <span className={`text-[10px] font-semibold ${isActive ? 'text-orange-500' : 'text-gray-400'}`}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

function CategoryPills({ selected, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 py-3">
      {CATEGORIES.map(cat => {
        const Icon = cat.icon
        const isActive = selected === cat.id
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full whitespace-nowrap transition-all duration-200 text-sm font-semibold shrink-0 ${
              isActive
                ? 'text-white shadow-lg'
                : 'bg-white text-gray-600 shadow-sm border border-gray-100'
            }`}
            style={isActive ? { background: cat.color, boxShadow: `0 4px 14px ${cat.color}40` } : {}}
          >
            <Icon size={16} />
            {cat.name}
          </button>
        )
      })}
    </div>
  )
}

function JobCard({ job, onOpen, onToggleSave, saved }) {
  const cat = CATEGORIES.find(c => c.id === job.category)
  return (
    <div
      className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 active:scale-[0.98] transition-transform duration-150 slide-up"
      onClick={() => onOpen(job)}
    >
      <div className="flex items-start justify-between mb-2.5">
        <div className="flex items-center gap-2.5">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: `${cat?.color}15` }}>
            {cat && <cat.icon size={22} style={{ color: cat.color }} />}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-[15px] leading-tight">{job.title}</h3>
            <p className="text-gray-400 text-xs mt-0.5">{job.company}</p>
          </div>
        </div>
        <button
          onClick={e => { e.stopPropagation(); onToggleSave(job.id) }}
          className="p-1.5 -mr-1 -mt-0.5"
        >
          <Heart
            size={20}
            className={saved ? 'text-red-500 fill-red-500' : 'text-gray-300'}
            strokeWidth={2}
          />
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {job.urgent && (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-red-50 text-red-500">
            <Zap size={11} className="fill-red-500" /> Срочно
          </span>
        )}
        {job.tags.map(tag => (
          <span key={tag} className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-gray-50 text-gray-500">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <MapPin size={13} /> {job.location.split(',')[0]}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={13} /> {job.time}
          </span>
        </div>
        <span className="font-extrabold text-sm text-gray-900">{job.pay}</span>
      </div>
    </div>
  )
}

function JobDetail({ job, onClose, saved, onToggleSave }) {
  const cat = CATEGORIES.find(c => c.id === job.category)
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-t-3xl w-full max-w-[480px] max-h-[85vh] overflow-y-auto pb-8"
        style={{ animation: 'slideUp 0.3s ease-out' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-10 h-1 rounded-full bg-gray-200" />
        </div>

        <div className="px-5 pt-2 pb-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ background: `${cat?.color}15` }}>
                {cat && <cat.icon size={28} style={{ color: cat.color }} />}
              </div>
              <div>
                <h2 className="font-extrabold text-xl text-gray-900">{job.title}</h2>
                <p className="text-gray-400 text-sm">{job.company}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-full bg-gray-100">
              <X size={18} className="text-gray-500" />
            </button>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-4 mb-5">
            <div className="flex items-center gap-1">
              <Star size={16} className="text-amber-400 fill-amber-400" />
              <span className="font-bold text-sm">{job.rating}</span>
              <span className="text-gray-400 text-xs">({job.reviews} отзывов)</span>
            </div>
            {job.urgent && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-red-50 text-red-500">
                <Zap size={12} className="fill-red-500" /> Срочно набираем
              </span>
            )}
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-3 gap-2.5 mb-5">
            <div className="bg-green-50 rounded-xl p-3 text-center">
              <DollarSign size={20} className="text-green-500 mx-auto mb-1" />
              <p className="text-xs font-bold text-gray-800">{job.pay}</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-3 text-center">
              <MapPin size={20} className="text-blue-500 mx-auto mb-1" />
              <p className="text-xs font-bold text-gray-800">{job.location.split(',')[0]}</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-3 text-center">
              <Clock size={20} className="text-purple-500 mx-auto mb-1" />
              <p className="text-xs font-bold text-gray-800">{job.time}</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-5">
            <h3 className="font-bold text-gray-900 mb-2">Описание</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{job.description}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {job.tags.map(tag => (
              <span key={tag} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 text-gray-600">
                {tag}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => onToggleSave(job.id)}
              className={`p-3.5 rounded-2xl border-2 transition-colors ${
                saved ? 'border-red-200 bg-red-50' : 'border-gray-100 bg-gray-50'
              }`}
            >
              <Heart size={22} className={saved ? 'text-red-500 fill-red-500' : 'text-gray-400'} />
            </button>
            <button className="flex-1 py-3.5 rounded-2xl font-extrabold text-white text-base transition-all active:scale-95"
              style={{ background: `linear-gradient(135deg, ${cat?.color}, ${cat?.color}cc)`, boxShadow: `0 6px 20px ${cat?.color}40` }}>
              Откликнуться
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
  const urgentJobs = JOBS.filter(j => j.urgent)

  return (
    <div className="page-enter pb-24">
      {/* Header */}
      <div className="px-4 pt-5 pb-2">
        <div className="flex items-center justify-between mb-1">
          <div>
            <p className="text-gray-400 text-sm">Доброе время суток!</p>
            <h1 className="text-2xl font-extrabold text-gray-900">Найди подработку</h1>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-lg">
            <Bell size={18} className="text-white" />
          </div>
        </div>
      </div>

      {/* Search bar */}
      <div className="px-4 pb-2">
        <div className="flex items-center gap-2.5 bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100">
          <Search size={20} className="text-gray-300" />
          <input
            type="text"
            placeholder="Поиск работы, навыков..."
            className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-300 font-medium"
          />
          <div className="w-8 h-8 rounded-xl bg-orange-500 flex items-center justify-center">
            <Filter size={14} className="text-white" />
          </div>
        </div>
      </div>

      {/* Urgent banner */}
      <div className="px-4 py-3">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-4 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
          <div className="absolute bottom-0 left-12 w-16 h-16 bg-white/5 rounded-full translate-y-6" />
          <div className="relative z-10">
            <div className="flex items-center gap-1.5 mb-1">
              <Zap size={16} className="fill-white" />
              <span className="text-xs font-bold opacity-90">СРОЧНЫЕ ВАКАНСИИ</span>
            </div>
            <h3 className="font-extrabold text-lg mb-0.5">{urgentJobs.length} горячих предложений</h3>
            <p className="text-xs opacity-80">Работодатели ждут вас прямо сейчас</p>
          </div>
        </div>
      </div>

      {/* Categories */}
      <CategoryPills selected={category} onSelect={setCategory} />

      {/* Job list */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-extrabold text-gray-900">
            {category === 'all' ? 'Все вакансии' : CATEGORIES.find(c => c.id === category)?.name}
          </h2>
          <span className="text-xs font-semibold text-gray-400">{filtered.length} найдено</span>
        </div>
        <div className="flex flex-col gap-3">
          {filtered.map(job => (
            <JobCard
              key={job.id}
              job={job}
              onOpen={onOpenJob}
              saved={savedJobs.has(job.id)}
              onToggleSave={onToggleSave}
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

  const locations = ['all', 'Москва', 'Санкт-Петербург', 'Москва и МО']
  const filtered = JOBS.filter(j => {
    const matchQuery = !query || j.title.toLowerCase().includes(query.toLowerCase()) ||
      j.company.toLowerCase().includes(query.toLowerCase()) ||
      j.description.toLowerCase().includes(query.toLowerCase())
    const matchLocation = locationFilter === 'all' || j.location.includes(locationFilter)
    return matchQuery && matchLocation
  })

  return (
    <div className="page-enter pb-24">
      <div className="px-4 pt-5 pb-2">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-3">Поиск</h1>

        <div className="flex items-center gap-2.5 bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100 mb-3">
          <Search size={20} className="text-gray-300" />
          <input
            type="text"
            placeholder="Должность, компания..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-300 font-medium"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')}>
              <X size={16} className="text-gray-300" />
            </button>
          )}
        </div>

        {/* Location filters */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3">
          {locations.map(loc => (
            <button
              key={loc}
              onClick={() => setLocationFilter(loc)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                locationFilter === loc
                  ? 'bg-gray-900 text-white'
                  : 'bg-white text-gray-500 border border-gray-100'
              }`}
            >
              {loc === 'all' ? 'Все города' : loc}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pb-4">
        <p className="text-xs text-gray-400 font-semibold mb-3">{filtered.length} результатов</p>
        <div className="flex flex-col gap-3">
          {filtered.map(job => (
            <JobCard
              key={job.id}
              job={job}
              onOpen={onOpenJob}
              saved={savedJobs.has(job.id)}
              onToggleSave={onToggleSave}
            />
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12">
              <Search size={48} className="text-gray-200 mx-auto mb-3" />
              <p className="text-gray-400 font-semibold">Ничего не найдено</p>
              <p className="text-gray-300 text-sm mt-1">Попробуйте изменить запрос</p>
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
    <div className="page-enter pb-24">
      <div className="px-4 pt-5 pb-2">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-1">Избранное</h1>
        <p className="text-gray-400 text-sm mb-4">{saved.length} сохранённых вакансий</p>
      </div>

      <div className="px-4 pb-4">
        {saved.length > 0 ? (
          <div className="flex flex-col gap-3">
            {saved.map(job => (
              <JobCard
                key={job.id}
                job={job}
                onOpen={onOpenJob}
                saved={true}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Heart size={56} className="text-gray-200 mx-auto mb-4" />
            <p className="text-gray-400 font-bold text-lg">Пока пусто</p>
            <p className="text-gray-300 text-sm mt-1 max-w-[220px] mx-auto">Нажмите на сердечко, чтобы сохранить вакансию</p>
          </div>
        )}
      </div>
    </div>
  )
}

function ProfilePage() {
  const u = USER_PROFILE
  const stats = [
    { label: 'Выполнено', value: u.completedJobs, icon: Check, color: '#10B981' },
    { label: 'Рейтинг', value: u.rating, icon: Star, color: '#F59E0B' },
    { label: 'Заработано', value: u.earnings, icon: TrendingUp, color: '#3B82F6' },
  ]

  const menuItems = [
    { icon: Edit3, label: 'Редактировать профиль', color: '#6366F1' },
    { icon: Briefcase, label: 'Мои отклики', color: '#3B82F6' },
    { icon: Award, label: 'Достижения', color: '#F59E0B' },
    { icon: Bell, label: 'Уведомления', color: '#EF4444' },
    { icon: Settings, label: 'Настройки', color: '#6B7280' },
  ]

  return (
    <div className="page-enter pb-24">
      {/* Profile header */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-4 pt-6 pb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/10 rounded-full -translate-y-16 translate-x-16" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/10 rounded-full translate-y-10 -translate-x-8" />

        <div className="relative z-10 flex items-center gap-4 mb-5">
          <div className="w-18 h-18 rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white text-2xl font-extrabold shadow-xl"
            style={{ width: 72, height: 72 }}>
            {u.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-white">{u.name}</h1>
            <p className="text-gray-400 text-sm">С нами с {u.joined}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star size={14} className="text-amber-400 fill-amber-400" />
              <span className="text-amber-400 text-sm font-bold">{u.rating}</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2.5 relative z-10">
          {stats.map(stat => (
            <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
              <stat.icon size={18} style={{ color: stat.color }} className="mx-auto mb-1" />
              <p className="text-white font-extrabold text-sm">{stat.value}</p>
              <p className="text-gray-400 text-[10px] font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="px-4 -mt-3 relative z-20">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
          <h3 className="font-bold text-gray-900 text-sm mb-3">Контакты</h3>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                <Phone size={14} className="text-green-500" />
              </div>
              <span className="text-sm text-gray-600">{u.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                <Mail size={14} className="text-blue-500" />
              </div>
              <span className="text-sm text-gray-600">{u.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                <MapPin size={14} className="text-purple-500" />
              </div>
              <span className="text-sm text-gray-600">{u.city}</span>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
          <h3 className="font-bold text-gray-900 text-sm mb-3">Навыки</h3>
          <div className="flex flex-wrap gap-2">
            {u.skills.map(skill => (
              <span key={skill} className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-orange-50 text-orange-600">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Menu */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-4">
          {menuItems.map((item, i) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3.5 text-left active:bg-gray-50 transition-colors ${
                i < menuItems.length - 1 ? 'border-b border-gray-50' : ''
              }`}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: `${item.color}12` }}>
                <item.icon size={16} style={{ color: item.color }} />
              </div>
              <span className="flex-1 text-sm font-semibold text-gray-700">{item.label}</span>
              <ChevronRight size={16} className="text-gray-300" />
            </button>
          ))}
        </div>

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-red-50 text-red-500 font-bold text-sm mb-6">
          <LogOut size={16} />
          Выйти из аккаунта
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
    <>
      {page === 'home' && (
        <HomePage
          onOpenJob={setSelectedJob}
          savedJobs={savedJobs}
          onToggleSave={toggleSave}
          category={category}
          setCategory={setCategory}
        />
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
    </>
  )
}
