import React, { useState, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import {
  House, Calendar, EnvelopeSimple, FileText,
  Clock, CheckCircle, Archive, UserCircle, Plus
} from '@phosphor-icons/react';

const topNavLinks = [
  { text: 'Dashboard', icon: House, to: '/host/dashboard' },
  { text: 'Calendar', icon: Calendar, to: '/host/calendar' },
  { text: 'Inbox', icon: EnvelopeSimple, to: '/host/inbox' },
  { text: 'Resources', icon: FileText, to: '/host/resources' },
];

const experienceLinks = [
  { text: 'Pending Approval', icon: Clock, to: '/host/experiences/pending' },
  { text: 'Ongoing Experiences', icon: CheckCircle, to: '/host/experiences/approved' },
  { text: 'Completed Experiences', icon: Archive, to: '/host/experiences/completed' },
];

const Sidebar = ({ unreadCount }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const timerRef = useRef(null);

  const handleMouseEnter = () => {
    clearTimeout(timerRef.current);
    setIsExpanded(true);
  };

  const handleMouseLeave = () => {
    // A short delay before collapsing
    timerRef.current = setTimeout(() => {
      setIsExpanded(false);
    }, 300);
  };

  return (
      <div
          className={`bg-white h-[90vh] p-4 flex flex-col justify-between border-r border-gray-200 transition-all duration-300 ease-in-out ${isExpanded ? 'w-[17rem]' : 'w-20'}`}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
      >

        <div className="flex-grow overflow-y-auto">

          <nav className="space-y-2">
            {topNavLinks.map((link) => (
                <NavLink
                    to={link.to}
                    key={link.text}
                    className={({ isActive }) =>
                        `relative flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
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
                  {link.text === 'Inbox' && unreadCount > 0 && (
                      <span className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                          {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                  )}
                </NavLink>
            ))}
          </nav>
        </div>

        {/* This bottom section is now guaranteed to be visible */}
        <div className="flex-shrink-0 space-y-4">
          <NavLink
              to="/host/create-experience"
              className={`w-full bg-blue-600 text-white rounded-lg py-3 text-sm font-semibold hover:bg-blue-700 transition-all duration-300 flex items-center gap-2 ${isExpanded ? 'justify-start px-4' : 'justify-center'}`}
          >
            <Plus size={20} weight="bold" className="flex-shrink-0" />
            {isExpanded && <span className="truncate">Create experience</span>}
          </NavLink>
          <a href="/profile" className={`flex items-center p-2 text-sm font-medium text-gray-600 overflow-hidden ${isExpanded ? 'justify-start' : 'justify-center'}`}>
            <UserCircle size={32} className="mr-2 text-gray-400 flex-shrink-0" />
            {isExpanded && <span className="truncate">Profile</span>}
          </a>
        </div>
      </div>
  );
};

export default Sidebar;