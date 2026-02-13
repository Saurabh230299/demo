"use client";

import CounterPage from "./components/Counter";
import LoginPage from "./components/login/page";
import PaginationPage from "./components/pagination/page";
import DebouncedSearchPage from "./components/Search";
import TodoList from "./components/todoList/TodoList";
import WeatherPage from "./components/weather/page";
import TabSwitchApp from "./components/weather/TabSwitch";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-100">
      <h1 className="text-3xl font-bold mb-4 text-black">📝 Todo List</h1>
      {/* <TodoList /> */}
      {/* <CounterPage /> */}
      {/* <LoginPage /> */}
      {/* <PaginationPage /> */}
      <DebouncedSearchPage />
      {/* <WeatherPage /> */}
      {/* <TabSwitchApp /> */}
    </div>
  );
}