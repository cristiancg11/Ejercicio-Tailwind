export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-[350px] bg-white rounded-xl shadow-lg p-5">
        
        <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
          <span>Tue Feb 18 2025</span>
          <span>9:31:25 p.m.</span>
        </div>

        <h2 className="text-lg font-bold text-blue-900 mb-4">List Tailwind</h2>

        <div className="grid grid-cols-7 text-center text-sm text-gray-500 mb-4">
          <span>s</span>
          <span>m</span>
          <span>t</span>
          <span>w</span>
          <span>t</span>
          <span>f</span>
          <span>s</span>
        </div>

        <div className="grid grid-cols-7 text-center text-sm text-gray-700 mb-6">
          <span>24</span>
          <span>25</span>
          <span>26</span>
          <span>27</span>
          <span>28</span>
          <span>29</span>
          <span>30</span>
        </div>

        
        <div className="flex flex-col gap-3">

          <div className="flex items-center justify-between bg-green-50 rounded-lg p-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center rounded-full bg-green-500 text-white">✔</span>
              <span className="line-through text-gray-500 text-sm">take out the trash</span>
            </div>
            <span className="text-sm text-blue-500 font-medium">9:00 AM</span>
          </div>

          <div className="flex items-center justify-between bg-red-50 rounded-lg p-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center rounded-full bg-green-500 text-white">✔</span>
              <span className="line-through text-gray-500 text-sm italic">do homework</span>
            </div>
            <span className="text-sm text-blue-500 font-medium">12:00 PM</span>
          </div>

          <div className="flex items-center justify-between bg-blue-50 rounded-lg p-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center rounded-full border-2 border-gray-400"></span>
              <span className="text-sm text-gray-700">go to grocery store</span>
            </div>
            <span className="text-sm text-blue-500 font-medium">1:00 PM</span>
          </div>

          <div className="flex items-center justify-between bg-blue-50 rounded-lg p-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center rounded-full border-2 border-gray-400"></span>
              <span className="text-sm text-gray-700">run 5 kilometers</span>
            </div>
            <span className="text-sm text-blue-500 font-medium">4:20 PM</span>
          </div>

          <div className="flex items-center justify-between bg-blue-50 rounded-lg p-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center rounded-full border-2 border-gray-400"></span>
              <span className="text-sm text-gray-700">load the dishwasher</span>
            </div>
            <span className="text-sm text-blue-500 font-medium">9:00 PM</span>
          </div>

          <div className="flex items-center justify-between bg-blue-50 rounded-lg p-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center rounded-full border-2 border-gray-400"></span>
              <span className="text-sm text-gray-700">Take out the trash</span>
            </div>
            <span className="text-sm text-blue-500 font-medium">9:00 AM</span>
          </div>

        </div>
      </div>
    </main>
  )
}
