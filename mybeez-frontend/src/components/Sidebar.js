import React, { useState, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import {
  House,
  Calendar,
  EnvelopeSimple,
  FileText,
  Clock,
  CheckCircle,
  Archive,
  UserCircle,
  Plus
} from '@phosphor-icons/react';

const topNavLinks = [
  { text: 'Dashboard', icon: House, to: '/host/dashboard' },
  { text: 'Calendar', icon: Calendar, to: '/host/calendar' },
  { text: 'Inbox', icon: EnvelopeSimple, to: '/host/inbox' },
  { text: 'Resources', icon: FileText, to: '/host/resources' },
];

const experienceLinks = [
  { text: 'Pending Approval', icon: Clock, to: '/host/experiences/pending' },
  { text: 'Ongoing Experiences', icon: CheckCircle, to: '/host/experiences/ongoing' },
  { text: 'Completed Experiences', icon: Archive, to: '/host/experiences/completed' },
];

const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const timerRef = useRef(null);

  const handleMouseEnter = () => {
    clearTimeout(timerRef.current);
    setIsExpanded(true);
  };

  const handleMouseLeave = () => {
    timerRef.current = setTimeout(() => {
      setIsExpanded(false);
    }, 2000); // Collapse after 2 seconds of inactivity
  };

  return (
    <div
      className={`bg-white h-screen p-4 flex flex-col justify-between border-r border-gray-200 transition-all duration-300 ease-in-out ${isExpanded ? 'w-64' : 'w-20'}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div>
        <div className="mb-8 overflow-hidden">
          <h1 className={`text-xl font-bold text-gray-800 transition-opacity ${isExpanded ? 'opacity-100' : 'opacity-0'}`}>
            Experience Host
          </h1>
        </div>

        <nav className="space-y-2">
          {topNavLinks.map((link) => (
            <NavLink
              to={link.to}
              key={link.text}
              className={({ isActive }) =>
                `flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${isExpanded ? 'justify-start' : 'justify-center'}
                ${isActive
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <link.icon className="h-5 w-5 flex-shrink-0" weight="bold" />
              {isExpanded && <span className="ml-4 truncate">{link.text}</span>}
            </NavLink>
          ))}

          {experienceLinks.map((link) => (
            <NavLink
              to={link.to}
              key={link.text}
              className={({ isActive }) =>
                `flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${isExpanded ? 'justify-start' : 'justify-center'}
                ${isActive
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <link.icon className="h-5 w-5 flex-shrink-0" weight="bold" />
              {isExpanded && <span className="ml-4 truncate">{link.text}</span>}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="space-y-4">
        <NavLink
          to="/host/create-experience"
          key="Create Experience"
          className={`w-full bg-blue-600 text-white rounded-lg py-3 text-sm font-semibold hover:bg-blue-700 transition-all duration-300 flex items-center gap-2 ${isExpanded ? 'justify-start px-4' : 'justify-center'}`}
        >
          <Plus size={20} weight="bold" className="flex-shrink-0" />
          {isExpanded && <span className="truncate">Create experience</span>}
        </NavLink>
        <a href="#" className={`flex items-center p-2 text-sm font-medium text-gray-600 overflow-hidden ${isExpanded ? 'justify-start' : 'justify-center'}`}>
          <UserCircle size={32} className="mr-2 text-gray-400 flex-shrink-0" />
          {isExpanded && <span className="truncate">Profile</span>}
        </a>
      </div>
    </div>
  );
};

export default Sidebar;