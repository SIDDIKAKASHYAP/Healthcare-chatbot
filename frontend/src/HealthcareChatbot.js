import React, { useState, useEffect } from 'react';
import { MessageCircle, Hospital, Pill, Heart, AlertTriangle, BookOpen, Phone, Send } from 'lucide-react';

const HealthcareChatbot = () => {
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your health assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [userInfo, setUserInfo] = useState({ name: '', age: '', location: '' });
  const [reminders, setReminders] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);

  // Sample data for demonstration
  const emergencyContacts = [
    { name: 'National Emergency', number: '112' },
    { name: 'Medical Emergency', number: '108' },
    { name: 'Women Helpline', number: '1091' }
  ];

  const healthTips = [
    "Drink 8-10 glasses of water daily",
    "Exercise for at least 30 minutes daily",
    "Get 7-8 hours of sleep",
    "Eat 5 servings of fruits and vegetables daily",
    "Practice stress management techniques"
  ];

  const symptomChecker = {
    fever: "Possible causes: Viral infection, bacterial infection, heat exhaustion. Recommendation: Rest, hydration, consult doctor if fever persists over 3 days.",
    headache: "Possible causes: Stress, dehydration, eye strain, tension. Recommendation: Rest in dark room, hydrate, consider pain relief if needed.",
    cough: "Possible causes: Cold, allergies, respiratory infection. Recommendation: Stay hydrated, avoid irritants, consult doctor if persistent.",
    fatigue: "Possible causes: Lack of sleep, stress, poor nutrition, underlying condition. Recommendation: Ensure adequate rest, balanced diet, consult doctor if chronic."
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = { text: inputMessage, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    
    setLoading(true);
    
    // Simple AI response logic
    setTimeout(() => {
      let botResponse = "I understand your concern. ";
      
      // Simple keyword matching for symptoms
      const lowerInput = inputMessage.toLowerCase();
      let found = false;
      
      for (const [symptom, advice] of Object.entries(symptomChecker)) {
        if (lowerInput.includes(symptom)) {
          botResponse += advice;
          found = true;
          break;
        }
      }
      
      if (!found) {
        if (lowerInput.includes('hospital') || lowerInput.includes('doctor')) {
          botResponse += "I can help you find nearby hospitals. Please go to the 'Hospitals' tab and enter your pincode.";
        } else if (lowerInput.includes('medicine') || lowerInput.includes('reminder')) {
          botResponse += "You can set medicine reminders in the 'Reminders' tab. This helps ensure you don't miss your medications.";
        } else if (lowerInput.includes('emergency')) {
          botResponse += "For emergencies, please check the 'Emergency' tab for important contact numbers, or call 108 immediately.";
        } else {
          botResponse += "Can you describe your symptoms more specifically? I can help with common issues like fever, headache, cough, or fatigue.";
        }
      }
      
      botResponse += " Remember, this is for informational purposes only. Please consult a healthcare professional for proper diagnosis and treatment.";
      
      setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
      setLoading(false);
    }, 1000);

    setInputMessage('');
  };

  const findHospitals = (pincode) => {
    // Mock hospital data based on pincode
    const mockHospitals = [
      { name: 'City General Hospital', address: `Main Road, ${pincode}`, phone: '+91-XXXXXXXXXX', type: 'Multi-specialty' },
      { name: 'Community Health Center', address: `Health Street, ${pincode}`, phone: '+91-XXXXXXXXXX', type: 'Primary Care' },
      { name: 'Emergency Care Clinic', address: `Emergency Lane, ${pincode}`, phone: '+91-XXXXXXXXXX', type: '24/7 Emergency' }
    ];
    setHospitals(mockHospitals);
  };

  const addReminder = (medicine, time, frequency) => {
    if (medicine && time && frequency) {
      const newReminder = {
        id: Date.now(),
        medicine,
        time,
        frequency,
        active: true
      };
      setReminders(prev => [...prev, newReminder]);
    }
  };

  const removeReminder = (id) => {
    setReminders(prev => prev.filter(reminder => reminder.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl font-bold flex items-center">
          <Heart className="mr-2" />
          HealthBot Assistant
        </h1>
        <p className="text-blue-100">Your AI-powered health companion</p>
      </div>

      {/* Navigation */}
      <div className="bg-gray-100 border-b">
        <nav className="flex space-x-1 p-1">
          {[
            { id: 'chat', label: 'Chat', icon: MessageCircle },
            { id: 'hospitals', label: 'Hospitals', icon: Hospital },
            { id: 'reminders', label: 'Reminders', icon: Pill },
            { id: 'tips', label: 'Health Tips', icon: BookOpen },
            { id: 'emergency', label: 'Emergency', icon: AlertTriangle }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content Area */}
      <div className="h-96 overflow-hidden">
        {/* Chat Tab */}
        {activeTab === 'chat' && (
          <div className="h-full flex flex-col">
            <div className="flex-1 p-4 overflow-y-auto">
              {messages.map((message, index) => (
                <div key={index} className={`mb-4 ${message.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  <div
                    className={`inline-block p-3 rounded-lg max-w-xs ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-800'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="text-left mb-4">
                  <div className="inline-block p-3 rounded-lg bg-gray-200 text-gray-800">
                    Thinking...
                  </div>
                </div>
              )}
            </div>
            <div className="border-t p-4 flex">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Describe your symptoms or ask a health question..."
                className="flex-1 border rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button
                onClick={handleSendMessage}
                disabled={loading}
                className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Hospitals Tab */}
        {activeTab === 'hospitals' && (
          <div className="p-4 h-full overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Find Nearby Hospitals</h3>
            <div className="mb-4">
              <input
                type="text"
                placeholder="Enter your pincode"
                className="w-full border rounded-lg px-4 py-2 mb-2"
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && e.target.value) {
                    findHospitals(e.target.value);
                  }
                }}
              />
              <p className="text-sm text-gray-600">Press Enter to search</p>
            </div>
            {hospitals.map((hospital, index) => (
              <div key={index} className="border rounded-lg p-4 mb-3 bg-gray-50">
                <h4 className="font-semibold">{hospital.name}</h4>
                <p className="text-gray-600">{hospital.address}</p>
                <p className="text-blue-600">{hospital.phone}</p>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{hospital.type}</span>
              </div>
            ))}
          </div>
        )}

        {/* Reminders Tab */}
        {activeTab === 'reminders' && (
          <div className="p-4 h-full overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Medicine Reminders</h3>
            <div className="mb-4 p-4 border rounded-lg bg-gray-50">
              <h4 className="font-medium mb-2">Add New Reminder</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <input id="medicine" placeholder="Medicine name" className="border rounded px-3 py-2" />
                <input id="time" type="time" className="border rounded px-3 py-2" />
                <select id="frequency" className="border rounded px-3 py-2">
                  <option>Daily</option>
                  <option>Twice daily</option>
                  <option>Weekly</option>
                </select>
              </div>
              <button
                onClick={() => {
                  const medicine = document.getElementById('medicine').value;
                  const time = document.getElementById('time').value;
                  const frequency = document.getElementById('frequency').value;
                  addReminder(medicine, time, frequency);
                  document.getElementById('medicine').value = '';
                  document.getElementById('time').value = '';
                }}
                className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Add Reminder
              </button>
            </div>
            {reminders.map((reminder) => (
              <div key={reminder.id} className="border rounded-lg p-3 mb-2 flex justify-between items-center">
                <div>
                  <h4 className="font-medium">{reminder.medicine}</h4>
                  <p className="text-sm text-gray-600">{reminder.time} - {reminder.frequency}</p>
                </div>
                <button
                  onClick={() => removeReminder(reminder.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Health Tips Tab */}
        {activeTab === 'tips' && (
          <div className="p-4 h-full overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Daily Health Tips</h3>
            {healthTips.map((tip, index) => (
              <div key={index} className="border-l-4 border-green-500 pl-4 py-2 mb-3 bg-green-50">
                <p>{tip}</p>
              </div>
            ))}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold mb-2">Prevention is Better than Cure</h4>
              <p className="text-sm text-gray-700">
                Regular checkups, a balanced diet, exercise, and good hygiene practices 
                can prevent many health issues. Stay informed and take care of your health proactively.
              </p>
            </div>
          </div>
        )}

        {/* Emergency Tab */}
        {activeTab === 'emergency' && (
          <div className="p-4 h-full overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4 text-red-600">Emergency Contacts</h3>
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
              <p className="text-red-800 font-medium">
                In case of medical emergency, call immediately or visit the nearest hospital
              </p>
            </div>
            {emergencyContacts.map((contact, index) => (
              <div key={index} className="border rounded-lg p-4 mb-3 bg-red-50">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-red-800">{contact.name}</h4>
                    <p className="text-red-600 text-lg font-mono">{contact.number}</p>
                  </div>
                  <Phone className="w-6 h-6 text-red-600" />
                </div>
              </div>
            ))}
            <div className="mt-6 p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
              <h4 className="font-semibold mb-2 text-yellow-800">Quick Emergency Guide</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Stay calm and assess the situation</li>
                <li>• Call emergency services immediately</li>
                <li>• Provide clear location information</li>
                <li>• Follow first aid if trained</li>
                <li>• Don't move severely injured person</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HealthcareChatbot;