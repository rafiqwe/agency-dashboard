"use client";

import Image from "next/image";
import React, { useState } from "react";
import { AiFillHome } from "react-icons/ai";
import { FiMenu, FiX } from "react-icons/fi";
import { IoMdContact } from "react-icons/io";
import { MdUnsubscribe } from "react-icons/md";
import { UserButton } from "@clerk/nextjs";
import Button from "../ui/Button";

const Sidebar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <>
      {/* Mobile Top Navbar */}
      <header className="md:hidden sticky top-0 z-30 flex items-center justify-between px-4 h-16 bg-[#FAFAFA] border-b border-gray-200 text-black">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="p-2 -ml-1 rounded-lg text-black hover:bg-[#EBEBEB] transition-colors cursor-pointer"
            aria-label="Open navigation menu"
          >
            <FiMenu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <Image
              src={"/images/rarnode-logo.webp"}
              alt="rarnode logo"
              width={24}
              height={24}
              className="w-6 h-6 object-contain rounded-full"
            />
            <span className="text-lg font-bold font-mono text-black">
              Rarnode
            </span>
          </div>
        </div>
        <UserButton />
      </header>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px]"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}

      {/* Sidebar (Fixed on Desktop, Slide-Over Drawer on Mobile) */}
      <aside
        className={`fixed top-0 left-0 z-50 md:z-20 w-65 md:w-60 h-screen bg-[#FAFAFA] text-black py-5 border-r border-gray-200 flex flex-col justify-between transition-transform duration-200 ease-out ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="overflow-y-auto">
          <div className="border-b pb-5 border-gray-200 flex items-center justify-between px-4">
            <h3 className="text-xl font-bold text-black font-mono gap-2 flex items-center">
              <Image
                src={"/images/rarnode-logo.webp"}
                alt="rarnode logo"
                width={24}
                height={24}
                className="w-6 h-6 object-contain rounded-full"
              />
              <span>Rarnode</span>
            </h3>
            <button
              type="button"
              onClick={closeMobileMenu}
              className="md:hidden p-1.5 rounded-lg text-gray-600 hover:text-black hover:bg-[#EBEBEB] transition-colors cursor-pointer"
              aria-label="Close navigation menu"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          <div className="px-4">
            {/* Dashboard button */}
            <div className="mt-8 w-full">
              <Button
                path="/dashboard"
                icon={<AiFillHome />}
                text="Dashboard"
                onClick={closeMobileMenu}
              />
            </div>

            {/* Label of messages and contact message */}
            <div className="mt-8">
              <h4 className="text-xs uppercase tracking-wider font-mono font-semibold text-[#797979] px-1">
                Contacts
              </h4>
              <div className="flex flex-col gap-1.5 mt-3">
                <Button
                  path="/dashboard/contacts"
                  icon={<IoMdContact />}
                  text="Contacts"
                  onClick={closeMobileMenu}
                />
                <Button
                  path="/dashboard/subscribers"
                  icon={<MdUnsubscribe />}
                  text="Subscribers"
                  onClick={closeMobileMenu}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 pt-5 border-t border-gray-200">
          <UserButton showName />
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
