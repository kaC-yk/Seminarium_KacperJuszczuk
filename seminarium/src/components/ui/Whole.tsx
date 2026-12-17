import * as React from 'react';

export default function Whole() {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center px-4 bg-black-100 dark:bg-gray-700">
      <div className="text-lg font-bold text-gray-900 dark:text-gray-100">Witaj w aplikacji!</div>
      <div className="text-md font-normal text-gray-700 dark:text-gray-300">To jest przykładowa aplikacja stworzona przy użyciu React Native i Expo.</div>
    </div>
  );
}