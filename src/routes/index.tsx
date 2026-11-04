import { useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { useAuthSession, useSignOut } from "@/components/auth-session";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NovexTrade | Advanced AI Trading Platform" },
      { name: "description", content: "Trade crypto with advanced tools, live market data and bank-level security on NovexTrade." },
      { property: "og:title", content: "NovexTrade | Advanced AI Trading Platform" },
      { property: "og:description", content: "Trade crypto with advanced tools, live market data and bank-level security on NovexTrade." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "className": "\x66ont-medium", "lang": "en", "style": { "--color-primary": "#3b82f6", "--color-primary-hover": "#2563eb", "--color-primary-light": "#dbeafe", "--gradient-primary": "from-blue-600 to-blue-700" } as import("react").CSSProperties }, body: {  } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="root">
        <div className={"\x62g-gray-50 \x64ark:\x62g-slate-900 \x74ransition-colors \x64uration-300 [min-height:100vh] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
          <div className={"flex flex-col \x62g-gradient-to-br \x66rom-slate-900 \x76ia-blue-900 \x74o-slate-900 [min-height:100vh]"}>
            <ImportedHeader />
            <div className={"\x62g-gradient-to-r \x66rom-slate-900 \x76ia-slate-800 \x74o-slate-900 \x62order-b \x62order-slate-700/\x350 \x70y-3 overflow-hidden"}>
              <div className={"[&]:relative"}>
                <div className={"flex \x73pace-x-8 \x61nimate-scroll [&]:items-center [&]:whitespace-nowrap"}>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>₿</span>
                    <span className={"text-white \x66ont-medium"}>BTC/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$67,890.45</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>2.34%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $28.4B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>Ξ</span>
                    <span className={"text-white \x66ont-medium"}>ETH/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$3,456.78</span>
                    <span className={"flex \x66ont-medium \x74ext-red-400 [&]:items-center [color:rgb(248_113_113/var(--tw-text-opacity,1))]"}><span className="mr-1">↘</span>1.23%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $15.2B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>◎</span>
                    <span className={"text-white \x66ont-medium"}>SOL/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$145.67</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>8.92%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $2.1B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>🔗</span>
                    <span className={"text-white \x66ont-medium"}>LINK/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$14.56</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>3.45%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.8B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>🔺</span>
                    <span className={"text-white \x66ont-medium"}>AVAX/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$34.21</span>
                    <span className={"flex \x66ont-medium \x74ext-red-400 [&]:items-center [color:rgb(248_113_113/var(--tw-text-opacity,1))]"}><span className="mr-1">↘</span>2.17%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.3B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>●</span>
                    <span className={"text-white \x66ont-medium"}>DOT/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$8.23</span>
                    <span className={"flex \x66ont-medium \x74ext-red-400 [&]:items-center [color:rgb(248_113_113/var(--tw-text-opacity,1))]"}><span className="mr-1">↘</span>0.89%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.5B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>₳</span>
                    <span className={"text-white \x66ont-medium"}>ADA/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$0.46</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>5.67%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.9B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>🔷</span>
                    <span className={"text-white \x66ont-medium"}>MATIC/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$1.23</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>4.56%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.3B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>₿</span>
                    <span className={"text-white \x66ont-medium"}>BTC/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$67,890.45</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>2.34%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $28.4B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>Ξ</span>
                    <span className={"text-white \x66ont-medium"}>ETH/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$3,456.78</span>
                    <span className={"flex \x66ont-medium \x74ext-red-400 [&]:items-center [color:rgb(248_113_113/var(--tw-text-opacity,1))]"}><span className="mr-1">↘</span>1.23%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $15.2B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>◎</span>
                    <span className={"text-white \x66ont-medium"}>SOL/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$145.67</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>8.92%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $2.1B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>🔗</span>
                    <span className={"text-white \x66ont-medium"}>LINK/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$14.56</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>3.45%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.8B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>🔺</span>
                    <span className={"text-white \x66ont-medium"}>AVAX/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$34.21</span>
                    <span className={"flex \x66ont-medium \x74ext-red-400 [&]:items-center [color:rgb(248_113_113/var(--tw-text-opacity,1))]"}><span className="mr-1">↘</span>2.17%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.3B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>●</span>
                    <span className={"text-white \x66ont-medium"}>DOT/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$8.23</span>
                    <span className={"flex \x66ont-medium \x74ext-red-400 [&]:items-center [color:rgb(248_113_113/var(--tw-text-opacity,1))]"}><span className="mr-1">↘</span>0.89%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.5B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>₳</span>
                    <span className={"text-white \x66ont-medium"}>ADA/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$0.46</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>5.67%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.9B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>🔷</span>
                    <span className={"text-white \x66ont-medium"}>MATIC/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$1.23</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>4.56%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.3B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>₿</span>
                    <span className={"text-white \x66ont-medium"}>BTC/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$67,890.45</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>2.34%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $28.4B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>Ξ</span>
                    <span className={"text-white \x66ont-medium"}>ETH/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$3,456.78</span>
                    <span className={"flex \x66ont-medium \x74ext-red-400 [&]:items-center [color:rgb(248_113_113/var(--tw-text-opacity,1))]"}><span className="mr-1">↘</span>1.23%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $15.2B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>◎</span>
                    <span className={"text-white \x66ont-medium"}>SOL/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$145.67</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>8.92%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $2.1B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>🔗</span>
                    <span className={"text-white \x66ont-medium"}>LINK/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$14.56</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>3.45%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.8B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>🔺</span>
                    <span className={"text-white \x66ont-medium"}>AVAX/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$34.21</span>
                    <span className={"flex \x66ont-medium \x74ext-red-400 [&]:items-center [color:rgb(248_113_113/var(--tw-text-opacity,1))]"}><span className="mr-1">↘</span>2.17%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.3B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>●</span>
                    <span className={"text-white \x66ont-medium"}>DOT/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$8.23</span>
                    <span className={"flex \x66ont-medium \x74ext-red-400 [&]:items-center [color:rgb(248_113_113/var(--tw-text-opacity,1))]"}><span className="mr-1">↘</span>0.89%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.5B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>₳</span>
                    <span className={"text-white \x66ont-medium"}>ADA/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$0.46</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>5.67%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.9B</span>
                  </div>
                  <div className={"flex \x73pace-x-3 \x74ext-sm \x68over:\x62g-slate-700/\x330 \x70x-3 \x70y-1 rounded-lg \x74ransition-colors cursor-pointer [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
                    <span className={"text-white \x66ont-medium \x74ext-lg"}>🔷</span>
                    <span className={"text-white \x66ont-medium"}>MATIC/USDT</span>
                    <span className={"text-white \x66ont-bold"}>$1.23</span>
                    <span className={"flex \x66ont-medium \x74ext-green-400 [&]:items-center [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}><span className="mr-1">↗</span>4.56%</span>
                    <span className={"text-slate-400 \x74ext-xs"}>Vol: $0.3B</span>
                  </div>
                </div>
              </div>
            </div>
            <main className={"[&]:flex-1"}>
              <ImportedSectionNovexTradeAITradingPlatform />
              <ImportedSection />
              <ImportedSectionWhyChooseOurPlatform />
              <ImportedSectionTrustedByTradersWorldwide />
              <section className={"\x70y-20"}>
                <div className={"max-w-4xl \x6dx-auto \x70x-4 \x73m:\x70x-6 \x6cg:\x70x-8 [&]:text-center"}>
                  <div className={"\x62g-gradient-to-r \x66rom-blue-600/\x320 \x74o-purple-600/\x320 rounded-2xl p-12 \x62ackdrop-blur-sm \x62order \x62order-slate-700/\x350"}>
                    <h2 className={"\x74ext-4xl \x66ont-bold text-white mb-6"}>Ready to Start Trading?</h2>
                    <p className={"\x74ext-xl \x74ext-slate-300 mb-8 [color:rgb(203_213_225/var(--tw-text-opacity,1))]"}>Join thousands of successful traders and start your journey today</p>
                    <div className={"flex flex-col \x73m:\x66lex-row [&]:justify-center [gap:1rem]"}>
                      <AccountAction className={"\x70x-4 \x70y-2 rounded-lg \x66ont-medium \x74ransition-all w-full \x73m:\x77-auto \x62g-gradient-to-r \x66rom-blue-500 \x74o-purple-600 \x68over:\x66rom-blue-600 \x68over:\x74o-purple-700 \x74ransform \x68over:\x73cale-105 \x74ransition-all \x64uration-300 text-white \x73hadow-lg [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} destination="signup" label="Create Free Account" />
                      <button className={"\x70x-4 \x70y-2 rounded-lg \x66ont-medium \x74ransition-all w-full \x73m:\x77-auto text-white \x62order-2 \x62order-white/\x320 \x68over:\x62g-white/\x310 \x68over:\x62order-white/\x340 \x74ransition-all \x64uration-300 [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Learn More</button>
                    </div>
                  </div>
                </div>
              </section>
            </main>
            <ImportedFooter />
          </div>
          <div className={"bottom-4 right-4 z-[120] \x73m:\x62ottom-6 \x73m:\x72ight-6 [&]:fixed"}>
            <button className={"group flex h-16 w-16 rounded-[1.7rem] \x62order \x62order-cyan-300/\x340 \x62g-gradient-to-br \x66rom-sky-400 \x76ia-cyan-400 \x74o-blue-500 text-white \x73hadow-[\x30_18px_45px_rgba(\x314,\x3165,\x3233,\x30.\x334)] \x74ransition \x64uration-300 \x68over:\x2dtranslate-y-1 [&]:items-center [&]:justify-center [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter,-webkit-backdrop-filter] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} type="button" aria-label="Open support chat">
              <svg className={"h-7 w-7 \x74ransition-transform \x64uration-300 \x67roup-hover:\x73cale-110 [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function ImportedHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className={"\x62g-white \x64ark:\x62g-slate-900 \x73hadow-lg \x62order-b \x62order-gray-200 \x64ark:\x62order-slate-700 \x73ticky [&]:sticky [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [top:0px] [z-index:40]"}>
      <nav className={"max-w-7xl \x6dx-auto \x70x-4 \x73m:\x70x-6 \x6cg:\x70x-8"}>
        <div className={"flex h-16 [&]:items-center [&]:justify-between"}>
          <div className={"flex [&]:items-center"} tabIndex={0}>
            <a className={"flex \x73pace-x-2 [&]:items-center [text-decoration:inherit]"} href="/">
              <div className={"w-8 h-8 \x62g-gradient-to-r \x66rom-blue-600 \x74o-purple-600 rounded-lg flex [&]:items-center [&]:justify-center"}>
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className={"\x74ext-xl \x66ont-bold text-gray-900 \x64ark:\x74ext-white"}>NovexTrade</span>
            </a>
          </div>
          <div className={"hidden \x6dd:\x66lex \x73pace-x-6 [&]:items-center"}>
            <div tabIndex={0}>
              <a className={"flex \x73pace-x-2 \x70x-3 \x70y-2 rounded-md \x74ext-sm \x66ont-medium \x74ransition-colors \x64uration-200 text-gray-600 \x64ark:\x74ext-gray-300 \x68over:\x74ext-blue-600 \x64ark:\x68over:\x74ext-blue-400 [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/about">
                <span>About</span>
              </a>
            </div>
            <div tabIndex={0}>
              <a className={"flex \x73pace-x-2 \x70x-3 \x70y-2 rounded-md \x74ext-sm \x66ont-medium \x74ransition-colors \x64uration-200 text-gray-600 \x64ark:\x74ext-gray-300 \x68over:\x74ext-blue-600 \x64ark:\x68over:\x74ext-blue-400 [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/contact">
                <span>Contact</span>
              </a>
            </div>
          </div>
          <div className={"flex \x73pace-x-4 [&]:items-center"}>
            <button className={"p-2 text-gray-600 \x64ark:\x74ext-gray-300 \x68over:\x74ext-blue-600 \x64ark:\x68over:\x74ext-blue-400 \x68over:\x62g-gray-100 \x64ark:\x68over:\x62g-slate-800 rounded-lg \x74ransition-all \x64uration-200 [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} aria-label="Toggle theme" tabIndex={0}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </button>
            <div className={"hidden \x6dd:\x66lex \x73pace-x-3 [&]:items-center"}>
              <AccountAction className={"inline-flex rounded-xl \x66ont-medium \x74racking-[\x30.\x301em] \x74ransition-all \x64uration-200 \x66ocus:\x6futline-none \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 disabled:opacity-50 \x64isabled:\x63ursor-not-allowed \x64isabled:\x73hadow-none text-gray-600 \x68over:\x74ext-gray-900 \x68over:\x62g-gray-100 \x66ocus:\x72ing-gray-500 \x64ark:\x74ext-slate-300 \x64ark:\x68over:\x62g-slate-800 \x64ark:\x68over:\x74ext-white \x70x-3.\x35 \x70y-2 \x74ext-sm [&]:items-center [&]:justify-center [&]:min-h-[42px] [&]:whitespace-nowrap [gap:0.5rem] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} type="button" tabIndex={0} destination="login" />
              <AccountAction className={"inline-flex rounded-xl \x66ont-medium \x74racking-[\x30.\x301em] \x74ransition-all \x64uration-200 \x66ocus:\x6futline-none \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 disabled:opacity-50 \x64isabled:\x63ursor-not-allowed \x64isabled:\x73hadow-none \x62g-blue-600 text-white \x73hadow-sm \x73hadow-blue-900/\x320 \x68over:\x62g-blue-700 \x68over:\x73hadow-md \x66ocus:\x72ing-blue-500 \x70x-3.\x35 \x70y-2 \x74ext-sm [&]:items-center [&]:justify-center [&]:min-h-[42px] [&]:whitespace-nowrap [gap:0.5rem] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} type="button" tabIndex={0} destination="signup" />
            </div>
            <button className={"\x6dd:\x68idden p-2 text-gray-600 \x64ark:\x74ext-gray-300 \x68over:\x74ext-blue-600 \x64ark:\x68over:\x74ext-blue-400 \x68over:\x62g-gray-100 \x64ark:\x68over:\x62g-slate-800 rounded-lg \x74ransition-all \x64uration-200 [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} aria-label="Toggle mobile menu" aria-expanded={menuOpen} tabIndex={0} onClick={() => setMenuOpen((o) => !o)}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 py-3">
            <a href="/about" className="block px-4 py-3 no-underline text-gray-600 rounded-md hover:bg-gray-100 hover:text-blue-600">About</a>
            <a href="/contact" className="block px-4 py-3 no-underline text-gray-600 rounded-md hover:bg-gray-100 hover:text-blue-600">Contact</a>
            <div className="mt-2 border-t border-gray-200 pt-3 flex flex-col gap-2">
              <AccountAction type="button" className="w-full py-2 text-sm font-medium text-gray-600 rounded-xl hover:bg-gray-100" destination="login" />
              <AccountAction type="button" className="w-full py-2.5 text-sm font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-700" destination="signup" />
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

function ImportedSectionNovexTradeAITradingPlatform() {
  return (
    <section className={"overflow-hidden [&]:relative"}>
      <div className={"\x62g-gradient-to-r \x66rom-blue-600/\x320 \x74o-purple-600/\x320 [&]:absolute [inset:0px]"} />
      <div className={"max-w-7xl \x6dx-auto \x70x-4 \x73m:\x70x-6 \x6cg:\x70x-8 pt-20 pb-32 [&]:relative"}>
        <div className={"grid \x6cg:\x67rid-cols-2 [&]:items-center [gap:3rem]"}>
          <div className={"\x73pace-y-8"}>
            <h1 className={"\x74ext-5xl \x6cg:\x74ext-7xl \x66ont-bold text-white \x6ceading-tight"}>NovexTrade<span className={"\x62g-gradient-to-r \x66rom-blue-400 \x74o-purple-400 bg-clip-text [color:transparent]"}> AI Trading Platform</span></h1>
            <p className={"\x74ext-xl \x74ext-slate-300 \x6ceading-relaxed [color:rgb(203_213_225/var(--tw-text-opacity,1))]"}>Join millions of traders worldwide on the most trusted cryptocurrency exchange platform. Start your trading journey with advanced tools and unmatched security.</p>
            <div className={"flex flex-col \x73m:\x66lex-row [gap:1rem]"}>
              <AccountAction className={"\x70x-4 \x70y-2 rounded-lg \x66ont-medium \x74ransition-all w-full \x73m:\x77-auto \x62g-gradient-to-r \x66rom-blue-500 \x74o-purple-600 \x68over:\x66rom-blue-600 \x68over:\x74o-purple-700 text-white \x74ransform \x68over:\x73cale-105 \x74ransition-all \x64uration-300 \x73hadow-lg [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} destination="signup" label="Start Trading Now" />
              <button className={"\x70x-4 \x70y-2 rounded-lg \x66ont-medium \x74ransition-all w-full \x73m:\x77-auto text-white \x62order-2 \x62order-white/\x320 \x68over:\x62g-white/\x310 \x68over:\x62order-white/\x340 \x74ransition-all \x64uration-300 [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Try Smart Practice</button>
            </div>
          </div>
          <div className={"[&]:relative"}>
            <div className={"[&]:relative"}>
              <div className={"\x62g-gradient-to-r \x66rom-blue-500/\x320 \x74o-purple-500/\x320 rounded-2xl \x62lur-xl [&]:absolute [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [inset:0px]"} />
              <div className={"\x62g-gradient-to-br \x66rom-slate-800/\x380 \x74o-slate-900/\x380 \x62ackdrop-blur-sm \x62order \x62order-slate-700/\x350 rounded-2xl p-8 \x73hadow-2xl [&]:relative [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)]"}>
                <div className={"flex h-64 \x62g-gradient-to-br \x66rom-blue-500/\x310 \x74o-purple-500/\x310 rounded-xl overflow-hidden [&]:items-center [&]:justify-center"}>
                  <div className={"w-full h-full [&]:relative"}>
                    <div className={"\x62g-gradient-to-br \x66rom-slate-900 \x74o-slate-800 rounded-xl p-4 [&]:absolute [inset:0px]"}>
                      <div className={"flex mb-4 [&]:items-center [&]:justify-between"}>
                        <div className={"flex \x73pace-x-2 [&]:items-center"}>
                          <div className={"w-8 h-8 \x62g-gradient-to-r \x66rom-orange-400 \x74o-yellow-500 rounded-full flex text-white \x66ont-bold [&]:items-center [&]:justify-center"}>₿</div>
                          <div>
                            <p className={"text-white \x66ont-semibold"}>BTC/USDT</p>
                            <p className={"\x74ext-green-400 \x74ext-sm [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}>+2.34%</p>
                          </div>
                        </div>
                        <div className={"[&]:text-right"}>
                          <p className={"text-white \x74ext-xl \x66ont-bold"}>$67,890.45</p>
                          <p className={"\x74ext-green-400 \x74ext-sm [color:rgb(74_222_128/var(--tw-text-opacity,1))]"}>+$1,567.23</p>
                        </div>
                      </div>
                      <div className={"h-32 \x62g-slate-800/\x350 rounded-lg mb-4 overflow-hidden [&]:relative"}>
                        <svg className="w-full h-full" viewBox="0 0 200 80">
                          <defs>
                            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path className={"\x61nimate-pulse"} d="M0,60 Q25,45 50,40 T100,35 T150,30 T200,25" stroke="#3B82F6" strokeWidth="2" fill="none" />
                          <path d="M0,60 Q25,45 50,40 T100,35 T150,30 T200,25 L200,80 L0,80 Z" fill="url(#chartGradient)" />
                        </svg>
                      </div>
                      <div className="grid grid-cols-2 [gap:0.5rem]">
                        <button className={"\x62g-green-500 \x68over:\x62g-green-600 text-white \x70y-2 \x70x-4 rounded-lg \x66ont-medium \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>BUY</button>
                        <button className={"\x62g-red-500 \x68over:\x62g-red-600 text-white \x70y-2 \x70x-4 rounded-lg \x66ont-medium \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>SELL</button>
                      </div>
                    </div>
                    <div className={"\x62g-green-500 text-white \x74ext-xs \x70x-2 \x70y-1 rounded-full \x61nimate-bounce [&]:absolute [right:-0.5rem] [top:-0.5rem]"}>Live</div>
                    <div className={"\x62g-blue-500 text-white \x74ext-xs \x70x-2 \x70y-1 rounded-full [&]:absolute [bottom:-0.5rem] [left:-0.5rem]"}>24/7</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSection() {
  return (
    <section className={"\x70y-20 \x62g-slate-800/\x330 \x62ackdrop-blur-sm"}>
      <div className={"max-w-7xl \x6dx-auto \x70x-4 \x73m:\x70x-6 \x6cg:\x70x-8"}>
        <div className={"grid grid-cols-2 \x6cg:\x67rid-cols-4 [gap:2rem]"}>
          <div className={"group \x68over:\x73cale-105 \x74ransition-transform \x64uration-300 [&]:text-center [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
            <div className={"\x74ext-4xl mb-2 \x67roup-hover:\x73cale-110 \x74ransition-transform \x64uration-300 [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>👥</div>
            <div className={"\x74ext-3xl \x66ont-bold text-white mb-1 \x67roup-hover:\x74ext-blue-300 \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>500K+</div>
            <div className={"text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Active Traders</div>
          </div>
          <div className={"group \x68over:\x73cale-105 \x74ransition-transform \x64uration-300 [&]:text-center [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
            <div className={"\x74ext-4xl mb-2 \x67roup-hover:\x73cale-110 \x74ransition-transform \x64uration-300 [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>💰</div>
            <div className={"\x74ext-3xl \x66ont-bold text-white mb-1 \x67roup-hover:\x74ext-blue-300 \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>$2.5B+</div>
            <div className={"text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Daily Volume</div>
          </div>
          <div className={"group \x68over:\x73cale-105 \x74ransition-transform \x64uration-300 [&]:text-center [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
            <div className={"\x74ext-4xl mb-2 \x67roup-hover:\x73cale-110 \x74ransition-transform \x64uration-300 [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>🌍</div>
            <div className={"\x74ext-3xl \x66ont-bold text-white mb-1 \x67roup-hover:\x74ext-blue-300 \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>150+</div>
            <div className={"text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Countries</div>
          </div>
          <div className={"group \x68over:\x73cale-105 \x74ransition-transform \x64uration-300 [&]:text-center [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
            <div className={"\x74ext-4xl mb-2 \x67roup-hover:\x73cale-110 \x74ransition-transform \x64uration-300 [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>⚡</div>
            <div className={"\x74ext-3xl \x66ont-bold text-white mb-1 \x67roup-hover:\x74ext-blue-300 \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>99.9%</div>
            <div className={"text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Uptime</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWhyChooseOurPlatform() {
  return (
    <section className={"\x70y-20"}>
      <div className={"max-w-7xl \x6dx-auto \x70x-4 \x73m:\x70x-6 \x6cg:\x70x-8"}>
        <div className={"mb-16 [&]:text-center"}>
          <h2 className={"\x74ext-4xl \x66ont-bold text-white mb-4"}>Why Choose Our Platform?</h2>
          <p className={"\x74ext-xl \x74ext-slate-300 \x6dx-auto [color:rgb(203_213_225/var(--tw-text-opacity,1))] [max-width:48rem]"}>Experience the next generation of cryptocurrency trading with our cutting-edge platform</p>
        </div>
        <div className={"grid \x6dd:\x67rid-cols-2 \x6cg:\x67rid-cols-4 [gap:2rem]"}>
          <div className={"group \x68over:\x2dtranslate-y-2 \x74ransition-all \x64uration-300 [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
            <div className={"rounded-xl \x73hadow-lg h-full \x62g-gradient-to-br \x66rom-slate-800/\x350 \x74o-slate-900/\x350 \x62ackdrop-blur-sm \x62order \x62order-slate-700/\x350 \x68over:\x62order-blue-500/\x350 \x68over:\x73hadow-2xl \x68over:\x73hadow-blue-500/\x320 \x74ransition-all \x64uration-300 overflow-hidden [&]:relative [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [&:hover]:[box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)]"}>
              <div className={"\x70x-2 \x70y-1 \x74ext-xs \x66ont-bold rounded-full \x62g-green-500 text-white [&]:absolute [right:0.75rem] [top:0.75rem]"}>NEW</div>
              <div className={"p-6 [&]:text-center"}>
                <div className={"inline-flex w-16 h-16 rounded-full \x62g-gradient-to-r \x66rom-blue-500 \x74o-cyan-500 mb-4 \x74ext-2xl \x67roup-hover:\x73cale-110 \x74ransition-transform \x64uration-300 \x73hadow-lg [&]:items-center [&]:justify-center [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>📊</div>
                <h3 className={"\x74ext-xl \x66ont-semibold text-white mb-3 \x67roup-hover:\x74ext-blue-300 \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Advanced Trading Tools</h3>
                <p className={"\x74ext-slate-300 \x6ceading-relaxed mb-4 [color:rgb(203_213_225/var(--tw-text-opacity,1))]"}>Professional-grade charts and analysis tools for informed trading decisions.</p>
                <div className={"\x73pace-y-2"}>
                  <div className={"flex \x74ext-sm text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}><div className={"w-1.5 h-1.5 \x62g-blue-400 rounded-full mr-2 \x67roup-hover:\x62g-blue-300"} />Real-time charts</div>
                  <div className={"flex \x74ext-sm text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}><div className={"w-1.5 h-1.5 \x62g-blue-400 rounded-full mr-2 \x67roup-hover:\x62g-blue-300"} />Technical indicators</div>
                  <div className={"flex \x74ext-sm text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}><div className={"w-1.5 h-1.5 \x62g-blue-400 rounded-full mr-2 \x67roup-hover:\x62g-blue-300"} />Market analysis</div>
                </div>
              </div>
              <div className={"\x62g-gradient-to-r \x66rom-blue-500/\x30 \x76ia-blue-500/\x35 \x74o-purple-500/\x30 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-300 [&]:absolute [inset:0px] [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} />
            </div>
          </div>
          <div className={"group \x68over:\x2dtranslate-y-2 \x74ransition-all \x64uration-300 [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
            <div className={"rounded-xl \x73hadow-lg h-full \x62g-gradient-to-br \x66rom-slate-800/\x350 \x74o-slate-900/\x350 \x62ackdrop-blur-sm \x62order \x62order-slate-700/\x350 \x68over:\x62order-blue-500/\x350 \x68over:\x73hadow-2xl \x68over:\x73hadow-blue-500/\x320 \x74ransition-all \x64uration-300 overflow-hidden [&]:relative [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [&:hover]:[box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)]"}>
              <div className={"\x70x-2 \x70y-1 \x74ext-xs \x66ont-bold rounded-full \x62g-blue-500 text-white [&]:absolute [right:0.75rem] [top:0.75rem]"}>TRUSTED</div>
              <div className={"p-6 [&]:text-center"}>
                <div className={"inline-flex w-16 h-16 rounded-full \x62g-gradient-to-r \x66rom-green-500 \x74o-emerald-500 mb-4 \x74ext-2xl \x67roup-hover:\x73cale-110 \x74ransition-transform \x64uration-300 \x73hadow-lg [&]:items-center [&]:justify-center [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>🔒</div>
                <h3 className={"\x74ext-xl \x66ont-semibold text-white mb-3 \x67roup-hover:\x74ext-blue-300 \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Bank-Level Security</h3>
                <p className={"\x74ext-slate-300 \x6ceading-relaxed mb-4 [color:rgb(203_213_225/var(--tw-text-opacity,1))]"}>Your assets are protected with industry-leading security measures.</p>
                <div className={"\x73pace-y-2"}>
                  <div className={"flex \x74ext-sm text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}><div className={"w-1.5 h-1.5 \x62g-blue-400 rounded-full mr-2 \x67roup-hover:\x62g-blue-300"} />2FA authentication</div>
                  <div className={"flex \x74ext-sm text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}><div className={"w-1.5 h-1.5 \x62g-blue-400 rounded-full mr-2 \x67roup-hover:\x62g-blue-300"} />Cold storage</div>
                  <div className={"flex \x74ext-sm text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}><div className={"w-1.5 h-1.5 \x62g-blue-400 rounded-full mr-2 \x67roup-hover:\x62g-blue-300"} />Insurance coverage</div>
                </div>
              </div>
              <div className={"\x62g-gradient-to-r \x66rom-blue-500/\x30 \x76ia-blue-500/\x35 \x74o-purple-500/\x30 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-300 [&]:absolute [inset:0px] [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} />
            </div>
          </div>
          <div className={"group \x68over:\x2dtranslate-y-2 \x74ransition-all \x64uration-300 [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
            <div className={"rounded-xl \x73hadow-lg h-full \x62g-gradient-to-br \x66rom-slate-800/\x350 \x74o-slate-900/\x350 \x62ackdrop-blur-sm \x62order \x62order-slate-700/\x350 \x68over:\x62order-blue-500/\x350 \x68over:\x73hadow-2xl \x68over:\x73hadow-blue-500/\x320 \x74ransition-all \x64uration-300 overflow-hidden [&]:relative [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [&:hover]:[box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)]"}>
              <div className={"\x70x-2 \x70y-1 \x74ext-xs \x66ont-bold rounded-full \x62g-purple-500 text-white [&]:absolute [right:0.75rem] [top:0.75rem]"}>FAST</div>
              <div className={"p-6 [&]:text-center"}>
                <div className={"inline-flex w-16 h-16 rounded-full \x62g-gradient-to-r \x66rom-purple-500 \x74o-pink-500 mb-4 \x74ext-2xl \x67roup-hover:\x73cale-110 \x74ransition-transform \x64uration-300 \x73hadow-lg [&]:items-center [&]:justify-center [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>⚡</div>
                <h3 className={"\x74ext-xl \x66ont-semibold text-white mb-3 \x67roup-hover:\x74ext-blue-300 \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Lightning Fast Execution</h3>
                <p className={"\x74ext-slate-300 \x6ceading-relaxed mb-4 [color:rgb(203_213_225/var(--tw-text-opacity,1))]"}>Execute trades in milliseconds with our high-performance infrastructure.</p>
                <div className={"\x73pace-y-2"}>
                  <div className={"flex \x74ext-sm text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}><div className={"w-1.5 h-1.5 \x62g-blue-400 rounded-full mr-2 \x67roup-hover:\x62g-blue-300"} />0.1ms latency</div>
                  <div className={"flex \x74ext-sm text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}><div className={"w-1.5 h-1.5 \x62g-blue-400 rounded-full mr-2 \x67roup-hover:\x62g-blue-300"} />99.99% uptime</div>
                  <div className={"flex \x74ext-sm text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}><div className={"w-1.5 h-1.5 \x62g-blue-400 rounded-full mr-2 \x67roup-hover:\x62g-blue-300"} />High-frequency trading</div>
                </div>
              </div>
              <div className={"\x62g-gradient-to-r \x66rom-blue-500/\x30 \x76ia-blue-500/\x35 \x74o-purple-500/\x30 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-300 [&]:absolute [inset:0px] [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} />
            </div>
          </div>
          <div className={"group \x68over:\x2dtranslate-y-2 \x74ransition-all \x64uration-300 [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
            <div className={"rounded-xl \x73hadow-lg h-full \x62g-gradient-to-br \x66rom-slate-800/\x350 \x74o-slate-900/\x350 \x62ackdrop-blur-sm \x62order \x62order-slate-700/\x350 \x68over:\x62order-blue-500/\x350 \x68over:\x73hadow-2xl \x68over:\x73hadow-blue-500/\x320 \x74ransition-all \x64uration-300 overflow-hidden [&]:relative [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [&:hover]:[box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)]"}>
              <div className={"\x70x-2 \x70y-1 \x74ext-xs \x66ont-bold rounded-full \x62g-orange-500 text-white [&]:absolute [right:0.75rem] [top:0.75rem]"}>MOBILE</div>
              <div className={"p-6 [&]:text-center"}>
                <div className={"inline-flex w-16 h-16 rounded-full \x62g-gradient-to-r \x66rom-orange-500 \x74o-red-500 mb-4 \x74ext-2xl \x67roup-hover:\x73cale-110 \x74ransition-transform \x64uration-300 \x73hadow-lg [&]:items-center [&]:justify-center [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>📱</div>
                <h3 className={"\x74ext-xl \x66ont-semibold text-white mb-3 \x67roup-hover:\x74ext-blue-300 \x74ransition-colors [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Mobile Trading</h3>
                <p className={"\x74ext-slate-300 \x6ceading-relaxed mb-4 [color:rgb(203_213_225/var(--tw-text-opacity,1))]"}>Trade on the go with our responsive mobile platform.</p>
                <div className={"\x73pace-y-2"}>
                  <div className={"flex \x74ext-sm text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}><div className={"w-1.5 h-1.5 \x62g-blue-400 rounded-full mr-2 \x67roup-hover:\x62g-blue-300"} />iOS &amp; Android apps</div>
                  <div className={"flex \x74ext-sm text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}><div className={"w-1.5 h-1.5 \x62g-blue-400 rounded-full mr-2 \x67roup-hover:\x62g-blue-300"} />Push notifications</div>
                  <div className={"flex \x74ext-sm text-slate-400 \x67roup-hover:\x74ext-slate-300 \x74ransition-colors [&]:items-center [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}><div className={"w-1.5 h-1.5 \x62g-blue-400 rounded-full mr-2 \x67roup-hover:\x62g-blue-300"} />Offline mode</div>
                </div>
              </div>
              <div className={"\x62g-gradient-to-r \x66rom-blue-500/\x30 \x76ia-blue-500/\x35 \x74o-purple-500/\x30 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-300 [&]:absolute [inset:0px] [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionTrustedByTradersWorldwide() {
  return (
    <section className={"\x70y-20 \x62g-slate-800/\x330 \x62ackdrop-blur-sm"}>
      <div className={"max-w-4xl \x6dx-auto \x70x-4 \x73m:\x70x-6 \x6cg:\x70x-8"}>
        <div className={"mb-16 [&]:text-center"}>
          <h2 className={"\x74ext-4xl \x66ont-bold text-white mb-4"}>Trusted by Traders Worldwide</h2>
          <p className={"\x74ext-xl \x74ext-slate-300 [color:rgb(203_213_225/var(--tw-text-opacity,1))]"}>See what our community has to say</p>
        </div>
        <div className={"[&]:relative"}>
          <div className={"\x74ransition-all \x64uration-500 [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
            <div className={"rounded-xl \x73hadow-lg \x62g-gradient-to-br \x66rom-slate-800/\x350 \x74o-slate-900/\x350 \x62ackdrop-blur-sm \x62order-slate-700/\x350 \x68over:\x62order-blue-500/\x330 \x74ransition-all \x64uration-300 [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>
              <div className={"p-8 [&]:text-center"}>
                <div className={"\x74ext-6xl mb-4"}>👨‍💻</div>
                <blockquote className={"\x74ext-xl text-white mb-6 italic"}>"Best trading platform I've used. The analytics tools helped me increase my returns by 40%."</blockquote>
                <div>
                  <p className={"\x66ont-semibold text-white"}>Michael Chen</p>
                  <p className="text-slate-400">Crypto Investor</p>
                </div>
              </div>
            </div>
          </div>
          <div className={"flex mt-6 \x73pace-x-2 [&]:justify-center"}>
            <button className={"w-3 h-3 rounded-full \x74ransition-all \x64uration-300 \x62g-slate-600 \x68over:\x62g-slate-500 [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} />
            <button className={"w-3 h-3 rounded-full \x74ransition-all \x64uration-300 \x62g-blue-500 \x73cale-125 [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} />
            <button className={"w-3 h-3 rounded-full \x74ransition-all \x64uration-300 \x62g-slate-600 \x68over:\x62g-slate-500 [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className={"\x62g-gray-900 text-white overflow-hidden [&]:relative"}>
      <div className={"opacity-5 [&]:absolute [inset:0px]"}>
        <div className={"[&]:absolute [inset:0px]"} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" } as CSSProperties} />
      </div>
      <div className={"max-w-7xl \x6dx-auto \x70x-4 \x73m:\x70x-6 \x6cg:\x70x-8 [&]:relative"}>
        <div className={"\x70y-12 \x62order-b \x62order-slate-700"} style={{ opacity: "1" }}>
          <div className={"grid grid-cols-1 \x6cg:\x67rid-cols-2 [&]:items-center [gap:2rem]"}>
            <div style={{ opacity: "1", transform: "none" }}>
              <h3 className={"\x74ext-2xl \x66ont-bold mb-2 \x62g-gradient-to-r \x66rom-blue-400 \x74o-purple-400 bg-clip-text [color:transparent]"}>Stay Ahead of the Market</h3>
              <p className={"text-gray-400 \x74ext-lg"}>Get market insights, trading tips, and platform updates delivered to your inbox.</p>
            </div>
            <form className={"flex flex-col \x73m:\x66lex-row [gap:0.75rem]"} style={{ opacity: "1", transform: "none" }}>
              <div className={"[&]:flex-1"}>
                <div>
                  <div className={"[&]:relative"}>
                    <input className={"block w-full rounded-xl \x62order \x62g-white/\x395 \x74ransition-all \x64uration-200 \x66ocus:\x6futline-none \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-1 disabled:opacity-50 \x64isabled:\x63ursor-not-allowed \x64ark:\x62g-slate-900/\x390 \x70x-4 \x70y-2.\x35 \x74ext-sm \x73m:\x74ext-base \x62order-gray-300 text-slate-900 \x70laceholder:\x74ext-slate-400 \x66ocus:\x62order-blue-500 \x66ocus:\x72ing-blue-500 \x64ark:\x62order-slate-700 \x64ark:\x74ext-white w-full [&]:min-h-[46px] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} type="email" placeholder="Enter your email address" defaultValue="" />
                  </div>
                </div>
              </div>
              <button className={"inline-flex rounded-xl \x66ont-medium \x74racking-[\x30.\x301em] \x74ransition-all \x64uration-200 \x66ocus:\x6futline-none \x66ocus:\x72ing-2 \x66ocus:\x72ing-offset-2 disabled:opacity-50 \x64isabled:\x63ursor-not-allowed \x64isabled:\x73hadow-none \x62g-blue-600 text-white \x73hadow-sm \x73hadow-blue-900/\x320 \x68over:\x62g-blue-700 \x68over:\x73hadow-md \x66ocus:\x72ing-blue-500 \x70x-4 \x70y-2.\x35 \x74ext-sm \x73m:\x74ext-base \x73m:\x77-auto [&]:items-center [&]:justify-center [&]:min-h-[42px] [&]:whitespace-nowrap [gap:0.5rem] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} type="submit" tabIndex={0}>Subscribe</button>
            </form>
          </div>
        </div>
        <div className={"\x70y-12 grid grid-cols-1 \x6dd:\x67rid-cols-2 \x6cg:\x67rid-cols-5 [gap:2rem]"} style={{ opacity: "1" }}>
          <div className="[@media(min-width:1024px)]:[grid-column:span_1/span_1]" style={{ opacity: "1", transform: "none" }}>
            <div className={"flex \x73pace-x-3 mb-6 [&]:items-center"}>
              <div className={"w-10 h-10 \x62g-gradient-to-r \x66rom-blue-600 \x74o-purple-600 rounded-xl flex \x73hadow-lg [&]:items-center [&]:justify-center [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)]"}>
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className={"\x74ext-2xl \x66ont-bold"}>NovexTrade</span>
            </div>
            <p className={"text-gray-400 \x74ext-sm \x6ceading-relaxed mb-6"}>Empowering traders worldwide with cutting-edge technology, real-time market data, and secure trading experiences since 2020.</p>
            <div className={"flex \x73pace-x-4"}>
              <a className={"p-2 text-gray-400 \x68over:\x74ext-white \x68over:\x62g-slate-800 rounded-lg \x74ransition-all \x64uration-200 [text-decoration:inherit] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} aria-label="Follow us on Twitter" href="https://twitter.com/NovexTrade" rel="noopener noreferrer" tabIndex={0} target="_blank">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a className={"p-2 text-gray-400 \x68over:\x74ext-white \x68over:\x62g-slate-800 rounded-lg \x74ransition-all \x64uration-200 [text-decoration:inherit] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} aria-label="Follow us on LinkedIn" href="https://linkedin.com/company/NovexTrade" rel="noopener noreferrer" tabIndex={0} target="_blank">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a className={"p-2 text-gray-400 \x68over:\x74ext-white \x68over:\x62g-slate-800 rounded-lg \x74ransition-all \x64uration-200 [text-decoration:inherit] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} aria-label="Follow us on GitHub" href="https://github.com/NovexTrade" rel="noopener noreferrer" tabIndex={0} target="_blank">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a className={"p-2 text-gray-400 \x68over:\x74ext-white \x68over:\x62g-slate-800 rounded-lg \x74ransition-all \x64uration-200 [text-decoration:inherit] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} aria-label="Follow us on Discord" href="https://discord.gg/NovexTrade" rel="noopener noreferrer" tabIndex={0} target="_blank">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z" />
                </svg>
              </a>
              <a className={"p-2 text-gray-400 \x68over:\x74ext-white \x68over:\x62g-slate-800 rounded-lg \x74ransition-all \x64uration-200 [text-decoration:inherit] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} aria-label="Follow us on Telegram" href="https://t.me/NovexTrade" rel="noopener noreferrer" tabIndex={0} target="_blank">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </a>
            </div>
          </div>
          <div className={"\x73pace-y-4"} style={{ opacity: "1", transform: "none" }}>
            <h3 className={"text-white \x66ont-semibold \x74ext-lg"}>Platform</h3>
            <ul className={"\x73pace-y-3"}>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/dashboard">
                  <span className={"\x67roup-hover:\x75nderline"}>Dashboard</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/trade">
                  <span className={"\x67roup-hover:\x75nderline"}>Trading</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/portfolio">
                  <span className={"\x67roup-hover:\x75nderline"}>Portfolio</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/wallet">
                  <span className={"\x67roup-hover:\x75nderline"}>Wallet</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/api-docs">
                  <span className={"\x67roup-hover:\x75nderline"}>API Documentation</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
          <div className={"\x73pace-y-4"} style={{ opacity: "1", transform: "none" }}>
            <h3 className={"text-white \x66ont-semibold \x74ext-lg"}>Company</h3>
            <ul className={"\x73pace-y-3"}>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/about">
                  <span className={"\x67roup-hover:\x75nderline"}>About Us</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/careers">
                  <span className={"\x67roup-hover:\x75nderline"}>Careers</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/news">
                  <span className={"\x67roup-hover:\x75nderline"}>News &amp; Updates</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/blog">
                  <span className={"\x67roup-hover:\x75nderline"}>Blog</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/press">
                  <span className={"\x67roup-hover:\x75nderline"}>Press Kit</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
          <div className={"\x73pace-y-4"} style={{ opacity: "1", transform: "none" }}>
            <h3 className={"text-white \x66ont-semibold \x74ext-lg"}>Support</h3>
            <ul className={"\x73pace-y-3"}>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/help">
                  <span className={"\x67roup-hover:\x75nderline"}>Help Center</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/contact">
                  <span className={"\x67roup-hover:\x75nderline"}>Contact Support</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/status">
                  <span className={"\x67roup-hover:\x75nderline"}>System Status</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/security">
                  <span className={"\x67roup-hover:\x75nderline"}>Security Center</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/bug-bounty">
                  <span className={"\x67roup-hover:\x75nderline"}>Bug Bounty</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
          <div className={"\x73pace-y-4"} style={{ opacity: "1", transform: "none" }}>
            <h3 className={"text-white \x66ont-semibold \x74ext-lg"}>Legal</h3>
            <ul className={"\x73pace-y-3"}>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/privacy">
                  <span className={"\x67roup-hover:\x75nderline"}>Privacy Policy</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/terms">
                  <span className={"\x67roup-hover:\x75nderline"}>Terms of Service</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/cookies">
                  <span className={"\x67roup-hover:\x75nderline"}>Cookie Policy</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/compliance">
                  <span className={"\x67roup-hover:\x75nderline"}>Compliance</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
              <li>
                <a className={"text-gray-400 \x68over:\x74ext-white \x74ext-sm \x74ransition-colors \x64uration-200 flex group [&]:items-center [text-decoration:inherit] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/risk-disclosure">
                  <span className={"\x67roup-hover:\x75nderline"}>Risk Disclosure</span>
                  <svg className={"w-3 h-3 ml-1 opacity-0 \x67roup-hover:\x6fpacity-100 \x74ransition-opacity \x64uration-200 [transition-property:opacity] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className={"\x70y-8 \x62order-t \x62order-slate-700"} style={{ opacity: "1" }}>
          <div className={"flex flex-col \x6dd:\x66lex-row \x73pace-y-4 \x6dd:\x73pace-y-0 [&]:items-center [&]:justify-between"}>
            <div className={"flex flex-col \x73m:\x66lex-row \x73pace-y-2 \x73m:\x73pace-y-0 \x73m:\x73pace-x-6 \x74ext-sm text-gray-400 [&]:items-center"} style={{ opacity: "1", transform: "none" }}>
              <p>© 2026 NovexTrade. All rights reserved.</p>
              <div className={"flex \x73pace-x-4 [&]:items-center"}>
                <span className={"flex [&]:items-center"}><svg className={"w-4 h-4 mr-1 \x74ext-green-500 [color:rgb(34_197_94/var(--tw-text-opacity,1))]"} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>Secure &amp; Licensed</span>
                <span className={"flex [&]:items-center"}><svg className={"w-4 h-4 mr-1 \x74ext-blue-500 [color:rgb(59_130_246/var(--tw-text-opacity,1))]"} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm8 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V8z" clipRule="evenovenoddrule" /></svg>24/7 Support</span>
              </div>
            </div>
            <div className={"flex \x73pace-x-4 \x74ext-sm text-gray-400 [&]:items-center"} style={{ opacity: "1", transform: "none" }}>
              <span>Made with</span>
              <svg className={"w-4 h-4 \x74ext-red-500 [color:rgb(239_68_68/var(--tw-text-opacity,1))]"} style={{ transform: "scale(1.00668)" }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              <span>for traders</span>
            </div>
          </div>
        </div>
        <button className={"p-3 \x62g-gradient-to-r \x66rom-blue-600 \x74o-purple-600 text-white rounded-full \x73hadow-lg \x68over:\x73hadow-xl \x74ransition-all \x64uration-200 [&]:fixed [bottom:2rem] [box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)] [right:2rem] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [z-index:50] [&:hover]:[box-shadow:var(--tw-ring-offset-shadow,0_0_#0000),var(--tw-ring-shadow,0_0_#0000),var(--tw-shadow)]"} style={{ opacity: "1", transform: "none" }} aria-label="Back to top" tabIndex={0}>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </div>
    </footer>
  );
}

function AccountAction({ destination, className, label }: { destination: 'login' | 'signup'; className?: string; type?: string; tabIndex?: number; label?: string }) {
 const { user } = useAuthSession();
 const navigate = useNavigate();
 const signOut = useSignOut();
 const [error, setError] = useState('');
 const text = user ? destination === 'login' ? 'Sign Out' : 'My Account' : label ?? (destination === 'login' ? 'Sign In' : 'Get Started');
 return <span><Button variant="ghost" className={className} onClick={async () => {
   try { if (user && destination === 'login') await signOut(); else await navigate({ to: user ? '/dashboard' : destination === 'login' ? '/login' : '/signup' }); }
   catch { setError('Unable to continue. Please try again.'); }
 }}>{text}</Button>{error && <span role="alert">{error}</span>}</span>;
}
