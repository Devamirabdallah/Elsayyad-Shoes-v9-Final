#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
الصياد - خادم التطوير المحترف
Advanced Development Server v7.0
"""

import os
import sys
import json
import time
import mimetypes
import argparse
import webbrowser
from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
from datetime import datetime
from pathlib import Path

# تكوين الألوان للـ Console
class Colors:
    HEADER = '\033[95m'
    BLUE = '\033[94m'
    CYAN = '\033[96m'
    GREEN = '\033[92m'
    WARNING = '\033[93m'
    FAIL = '\033[91m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'

class AlSayadServer(SimpleHTTPRequestHandler):
    """خادم الصياد المتطور"""
    
    # إضافة أنواع MIME
    extensions_map = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'application/javascript',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
        '.ico': 'image/x-icon',
        '.woff': 'font/woff',
        '.woff2': 'font/woff2',
        '.ttf': 'font/ttf',
        '.otf': 'font/otf',
    }
    
    def do_GET(self):
        """معالجة طلبات GET"""
        # تسجيل الطلب
        self.log_request_details()
        
        # معالجة API endpoints
        if self.path.startswith('/api/'):
            self.handle_api_request()
            return
        
        # الصفحة الرئيسية
        if self.path == '/':
            self.path = '/index.html'
        
        # معالجة الملفات الثابتة
        return SimpleHTTPRequestHandler.do_GET(self)
    
    def do_POST(self):
        """معالجة طلبات POST"""
        try:
            content_length = int(self.headers.get('Content-Length', 0))
            if content_length > 0:
                post_data = self.rfile.read(content_length)
            else:
                post_data = b'{}'
            
            # معالجة API endpoints
            if self.path.startswith('/api/'):
                self.handle_api_post(post_data)
                return
            
            self.send_error(404, 'Not Found')
        except Exception as e:
            self.send_error(400, f'Bad Request: {str(e)}')
    
    def handle_api_request(self):
        """معالجة طلبات API"""
        parsed_path = urlparse(self.path)
        
        # Mock API responses
        api_responses = {
            '/api/products': self.get_products(),
            '/api/cart': self.get_cart(),
            '/api/orders': self.get_orders(),
            '/api/config': self.get_config()
        }
        
        response_data = api_responses.get(parsed_path.path, {"error": "Endpoint not found"})
        
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        
        self.wfile.write(json.dumps(response_data, ensure_ascii=False).encode('utf-8'))
    
    def handle_api_post(self, post_data):
        """معالجة POST لـ API"""
        try:
            data = json.loads(post_data.decode('utf-8'))
            
            # محاكاة معالجة البيانات
            response = {
                "success": True,
                "message": "تم استلام البيانات بنجاح",
                "data": data
            }
            
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            self.wfile.write(json.dumps(response, ensure_ascii=False).encode('utf-8'))
        except Exception as e:
            self.send_error(400, f'Bad Request: {str(e)}')
    
    def get_products(self):
        """الحصول على قائمة المنتجات (Mock)"""
        return {
            "products": [
                {
                    "id": 1,
                    "name": "الصياد برو رن",
                    "price": 1299,
                    "category": "running",
                    "image": "/images/product1.jpg"
                },
                {
                    "id": 2,
                    "name": "الصياد فوتبول",
                    "price": 999,
                    "category": "football",
                    "image": "/images/product2.jpg"
                }
            ],
            "total": 2
        }
    
    def get_cart(self):
        """الحصول على محتويات السلة (Mock)"""
        return {
            "items": [],
            "total": 0,
            "count": 0
        }
    
    def get_orders(self):
        """الحصول على الطلبات (Mock)"""
        return {
            "orders": [],
            "total": 0
        }
    
    def get_config(self):
        """الحصول على إعدادات الموقع"""
        return {
            "site": {
                "name": "الصياد",
                "version": "7.0.0"
            },
            "api": {
                "baseURL": f"http://localhost:{self.server.server_port}"
            }
        }
    
    def log_request_details(self):
        """تسجيل تفاصيل الطلب"""
        timestamp = datetime.now().strftime('%H:%M:%S')
        method = self.command
        path = self.path
        
        # تحديد اللون حسب نوع الملف
        if path.endswith('.html'):
            color = Colors.CYAN
        elif path.endswith('.css'):
            color = Colors.BLUE
        elif path.endswith('.js'):
            color = Colors.WARNING
        elif path.startswith('/api/'):
            color = Colors.GREEN
        else:
            color = Colors.ENDC
        
        print(f"{Colors.BOLD}[{timestamp}]{Colors.ENDC} {color}{method} {path}{Colors.ENDC}")
    
    def log_message(self, format, *args):
        """تخصيص رسائل السجل"""
        # تجاهل رسائل السجل الافتراضية
        pass
    
    def end_headers(self):
        """إضافة headers إضافية"""
        # CORS headers
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        
        # Security headers
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('X-Frame-Options', 'SAMEORIGIN')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        
        # استدعاء parent class method
        super().end_headers()

class ServerManager:
    """مدير الخادم"""
    
    def __init__(self, port=8000, auto_open=True, production=False):
        self.port = port
        self.auto_open = auto_open
        self.production = production
        self.server = None
    
    def print_banner(self):
        """طباعة شعار البداية"""
        banner = f"""
{Colors.CYAN}╔═══════════════════════════════════════════════╗
║                                               ║
║   {Colors.BOLD}🚀 خادم الصياد للتطوير - v7.0{Colors.CYAN}            ║
║   {Colors.WARNING}Al-Sayad Development Server{Colors.CYAN}                ║
║                                               ║
╚═══════════════════════════════════════════════╝{Colors.ENDC}
        """
        print(banner)
    
    def print_info(self):
        """طباعة معلومات الخادم"""
        info = f"""
{Colors.GREEN}✅ الخادم يعمل بنجاح!{Colors.ENDC}

{Colors.BOLD}📍 العناوين المتاحة:{Colors.ENDC}
   • Local:      {Colors.CYAN}http://localhost:{self.port}{Colors.ENDC}
   • Network:    {Colors.CYAN}http://127.0.0.1:{self.port}{Colors.ENDC}

{Colors.BOLD}📁 المجلد الحالي:{Colors.ENDC}
   {Colors.WARNING}{os.getcwd()}{Colors.ENDC}

{Colors.BOLD}⚙️ الوضع:{Colors.ENDC}
   {Colors.GREEN if not self.production else Colors.WARNING}{'التطوير' if not self.production else 'الإنتاج'}{Colors.ENDC}

{Colors.BOLD}🎮 التحكم:{Colors.ENDC}
   • {Colors.CYAN}Ctrl+C{Colors.ENDC} للإيقاف
   • {Colors.CYAN}Ctrl+R{Colors.ENDC} لإعادة التحميل (في المتصفح)

{Colors.BOLD}📊 السجلات:{Colors.ENDC}
        """
        print(info)
    
    def check_port(self):
        """التحقق من توفر المنفذ"""
        import socket
        
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        result = sock.connect_ex(('localhost', self.port))
        sock.close()
        
        if result == 0:
            print(f"{Colors.WARNING}⚠️ المنفذ {self.port} مستخدم بالفعل!{Colors.ENDC}")
            self.port = self.find_free_port()
            print(f"{Colors.GREEN}✅ تم استخدام المنفذ البديل: {self.port}{Colors.ENDC}")
    
    def find_free_port(self):
        """إيجاد منفذ فارغ"""
        import socket
        
        for port in range(8001, 9000):
            sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            result = sock.connect_ex(('localhost', port))
            sock.close()
            
            if result != 0:
                return port
        
        return 9000
    
    def start(self):
        """بدء الخادم"""
        try:
            # طباعة الشعار
            self.print_banner()
            
            # التحقق من المنفذ
            self.check_port()
            
            # إنشاء الخادم
            handler = AlSayadServer
            self.server = HTTPServer(('0.0.0.0', self.port), handler)
            self.server.allow_reuse_address = True
            
            # طباعة المعلومات
            self.print_info()
            
            # فتح المتصفح
            if self.auto_open:
                time.sleep(1)
                try:
                    webbrowser.open(f'http://localhost:{self.port}')
                    print(f"{Colors.GREEN}✅ تم فتح المتصفح تلقائياً{Colors.ENDC}\n")
                except Exception as e:
                    print(f"{Colors.WARNING}⚠️ لم يتمكن من فتح المتصفح: {e}{Colors.ENDC}\n")
            
            # بدء الخادم
            print(f"{Colors.CYAN}{'─' * 50}{Colors.ENDC}")
            self.server.serve_forever()
            
        except KeyboardInterrupt:
            print(f"\n{Colors.WARNING}⏹️ إيقاف الخادم...{Colors.ENDC}")
            if self.server:
                self.server.shutdown()
            print(f"{Colors.GREEN}✅ تم إيقاف الخادم بنجاح{Colors.ENDC}")
        except OSError as e:
            print(f"{Colors.FAIL}❌ خطأ في المنفذ: {e}{Colors.ENDC}")
            print(f"{Colors.WARNING}جرب استخدام منفذ مختلف: python server.py -p 8001{Colors.ENDC}")
            sys.exit(1)
        except Exception as e:
            print(f"{Colors.FAIL}❌ خطأ: {e}{Colors.ENDC}")
            sys.exit(1)

def main():
    """الدالة الرئيسية"""
    # معالج الوسائط
    parser = argparse.ArgumentParser(description='خادم الصياد للتطوير')
    parser.add_argument('-p', '--port', type=int, default=8000, help='رقم المنفذ')
    parser.add_argument('--no-browser', action='store_true', help='عدم فتح المتصفح تلقائياً')
    parser.add_argument('--production', action='store_true', help='وضع الإنتاج')
    
    args = parser.parse_args()
    
    # إنشاء وتشغيل الخادم
    manager = ServerManager(
        port=args.port,
        auto_open=not args.no_browser,
        production=args.production
    )
    
    manager.start()

if __name__ == "__main__":
    main()
