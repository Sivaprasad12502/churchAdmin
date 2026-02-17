import {
  KeyboardArrowDown,
  Menu as MenuIcon,
} from "@mui/icons-material";
import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const menuData = {
    Masters: {
      sections: [
        {
          title: "Church Configuration",
          items: [
            { label: "Church Info", path: "/church-info" },
            { label: "Priest Master", path: "/priest-master" },
            { label: "Diocese", path: "/diocese" },
          ],
        },
        {
          title: "Members",
          items: [
            { label: "Family", paths: "/family" },
            { label: "Relationship", paths: "/relationship" },
            { label: "Ward", paths: "/" },
            { label: "Grade", paths: "/grade" },
          ],
        },
        {
          title: "Miscellaneous",
          items: [
            { label: "Member Offers", path: "/member-offers" },
            { label: "Tomb Type", path: "/tomb-type" },
            { label: "Designation", path: "/designation" },
            { label: "Subscriptions", path: "/subscriptions" },
            { label: "Tomb Fees", path: "/tomb-fees" },
            { label: "Events", path: "/events" },
          ],
        },
        {
          title: "Accounts",
          items: [
            { label: "Account Ledger", path: "/account-ledger" },
            { label: "Ledger Group", path: "/ledger-group" },
            { label: "Sunday School", path: "/sunday-school", },
            { label: "Class", path: "/class" },
            { label: "Division", path: "/division" },
            { label: "Set Academic Year", path: "/set-academic-year" },
          ],
        },
        {
          title: "Users & Roles",
          items: [
            { label: "Users", path: "/users" },
            { label: "User Roles", path: "/user-roles" },
            { label: "User Permissions", path: "/user-permissions" },
          ],
        },
      ],
    },
    Activities: {
      sections: [
        {
          title: "Members",
          items: [
            { label: "Member Info", path: "/member-info" },
            { label: "Baptism Register", path: "/baptism-register" },
            { label: "Marriage Register", path: "/marriage-register" },
            { label: "Death Register", path: "/death-register" },
          ],
        },
        {
          title: "Accounts",
          items: [
            { label: "Receipts", path: "/receipts" },
            { label: "Payments", path: "/payments" },
            { label: "Qurbana Receipts", path: "/qurbana-receipts" },
          ],
        },
        {
          title: "Miscellaneous",
          items: [
            { label: "Priest Change", path: "/priest-change" },
            { label: "Visitor Management", path: "/visitor-management" },
            { label: "Committee", path: "/committee" },
          ],
        },
        {
          title: "Sunday School",
          items: [
            { label: "Student Activity", path: "/student-activity" },
            { label: "Student Attendance", path: "/student-attendance" },
            { label: "Student Registration", path: "/student-registration" },
          ],
        },
      ],
    },
    Reports: {
      sections: [
        {
          title: "Members",
          items: [
            { label: "Member List", path: "/member-list" },
            { label: "Age Wise List", path: "/age-wise-list" },
            { label: "Phone Directory", path: "/phone-directory" },
          ],
        },
        {
          title: "Registers",
          items: [
            { label: "Baptism Register", path: "/baptism-register-report" },
            { label: "Marriage Register", path: "/marriage-register-report" },
            { label: "Death Register", path: "/death-register-report" },
          ],
          highlight: true,
        },
        {
          title: "Accounts",
          items: [
            { label: "Day Book",paht:'/day-book'},
            { label: "Cash Book", path: "/cash-book" },
            { label: "Bank Book", path: "/bank-book" },
            { label: "General Ledger", path: "/general-ledger" },
            { label: "Member Ledger", path: "/member-ledger" },
            { label: "Income Expenditure", path: "/income-expenditure" },
            { label: "Subscription Due List", path: "/subscription-due-list" },
            { label: "Donations Register", path: "/donations-register" },
            { label: "Subscription Receipts", path: "/subscription-receipts" },
          ],
        },
        {
          title: "Committee",
          items: [
            { label: "List of Committee", path: "/list-of-committee" },
            { label: "Committee Members", path: "/committee-members" },
          ],
        },
        {
          title: "Sunday School",
          items: [
            { label: "Student Activity", path: "/student-activity-report" },
            { label: "Student List", path: "/student-list" },
            { label: "Student Attendance", path: "/student-attendance-report" },
          ],
          highlight: true,
        },
      ],
    },
  };

  const handleMouseEnter = (menu) => {
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <div onMouseLeave={handleMouseLeave}>
      <nav className="bg-white border-b-2 border-gray-300">
        {/* Main Navbar */}
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="shrink-0">
              <img src="/EgliseLogo.png" alt="Eglise Logo" className="h-12" />
            </div>

            {/* Desktop Menu - Center */}
            <div className="hidden lg:flex items-center gap-10 flex-1 justify-center">
              {Object.keys(menuData).map((menuKey) => (
                <div
                  key={menuKey}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(menuKey)}
                >
                  <button className="flex items-center gap-1 text-[#a8305d] font-semibold text-lg hover:text-[#8a2650] transition-colors">
                    {menuKey}
                    <KeyboardArrowDown className="text-[#a8305d]" />
                  </button>
                </div>
              ))}
            </div>

            {/* Hamburger Menu Button - Right */}
            <div className=" lg:hidden shrink-0">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-12 h-12 bg-white border-2 border-[#a8305d] rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
              >
                <MenuIcon className="text-[#a8305d]" fontSize="medium" />
              </button>
            </div>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        {activeDropdown && (
          <div
            className="hidden lg:block absolute left-0 right-0 bg-white border-t border-t-gray-900 border-b-3 border-bgray-900 shadow-sm z-50"
          >
          <div className="px-8 py-6">
            <div className="grid grid-cols-5 gap-8">
              {menuData[activeDropdown].sections.map((section, index) => (
                <div key={index}>
                  <h3
                    className={`text-lg font-bold mb-4 
                       text-[#a8305d]
                    `}
                  >
                    {section.title}
                  </h3>
                  <ul className="space-y-2 ml-3">
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex}>
                        <NavLink
                          to={item.paths}
                          className={`text-base hover:text-[#a8305d] transition-colors
                            text-black font-semibold
                          `}
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  p-4 justify-center ">
            {Object.entries(menuData).map(([menuKey, menuValue]) => (
              <div key={menuKey} className="space-y-2 text-center">
                <h3 className="text-[#a8305d] font-bold text-base">{menuKey}</h3>
                <div className="space-y-3 pl-4">
                  {menuValue.sections.map((section, sectionIndex) => (
                    <div key={sectionIndex}>
                      <h4
                        className={`text-sm font-semibold mb-2 ${
                          section.highlight ? "text-[#a8305d]" : "text-gray-900"
                        }`}
                      >
                        {section.title}
                      </h4>
                      <ul className="space-y-1.5 pl-3">
                        {section.items.map((item, itemIndex) => (
                          <li key={itemIndex}>
                            <NavLink
                              to={item.paths}
                              className={`text-sm hover:text-[#a8305d] transition-colors block ${
                                item.highlight ? "text-[#a8305d]" : "text-gray-700"
                              }`}
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {item.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
    </div>
  );
};

export default Navbar;
