        // بيانات الصناديق
        let boxes = [
            {
                id: 1,
                name: 'صندوق الورد الأول',
                number: '22',
                location: 'الحديقة الأمامية',
                status: 'connected',
                battery: 85,
                humidity: 45,
                temperature: 22,
                lastUpdate: 'منذ دقيقتين'
            },
            {
                id: 2,
                name: 'صندوق الورد الثاني',
                number: '28',
                location: 'الفناء الخلفي',
                status: 'disconnected',
                battery: 25,
                humidity: 65,
                temperature: 28,
                lastUpdate: 'منذ ساعة'
            },
            {
                id: 3,
                name: 'صندوق الورد الثالث',
                number: '20',
                location: 'البلكونة',
                status: 'connected',
                battery: 92,
                humidity: 50,
                temperature: 20,
                lastUpdate: 'منذ 30 ثانية'
            }
        ];

        let editingBoxId = null;

        // عرض الصناديق
        function renderBoxes() {
            const container = document.getElementById('boxesContainer');
            container.innerHTML = '';

            boxes.forEach(box => {
                const boxElement = document.createElement('div');
                boxElement.className = 'box-card';
                boxElement.innerHTML = `
                    <div class="box-header">
                        <div>
                            <h3 class="box-title">${box.name}</h3>
                            <p class="box-subtitle">${box.location}</p>
                        </div>
                        <div>
                            <span class="box-status ${box.status === 'connected' ? 'status-connected' : 'status-disconnected'}">
                                ${box.status === 'connected' ? 'متصل' : 'غير متصل'}
                            </span>
                            <button class="edit-btn" onclick="editBox(${box.id})">تعديل</button>
                            <button class="delete-btn" onclick="deleteBox(${box.id})">حذف</button>
                        </div>
                    </div>
                    
                    <div class="box-info">
                        <div class="info-item">
                            <div class="info-label">الحرارة</div>
                            <div class="info-value">${box.temperature}°</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">الرقم</div>
                            <div class="info-value">${box.number}</div>
                        </div>
                    </div>
                    
                    <div class="progress-section">
                        <div class="progress-label">
                            <span>البطارية</span>
                            <span>${box.battery}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill progress-battery" style="width: ${box.battery}%"></div>
                        </div>
                    </div>
                    
                    <div class="progress-section">
                        <div class="progress-label">
                            <span>الرطوبة</span>
                            <span>${box.humidity}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill progress-humidity" style="width: ${box.humidity}%"></div>
                        </div>
                    </div>
                    
                    <div class="last-update">آخر اتصال: ${box.lastUpdate}</div>
                `;
                container.appendChild(boxElement);
            });

            updateStats();
            renderNotifications();
        }

        // توليد التنبيهات بناءً على حالة الصناديق
        function renderNotifications() {
            const notifList = document.getElementById('notificationsList');
            notifList.innerHTML = '';

            const notifications = [];

            boxes.forEach(box => {
                if (box.battery < 30) {
                    notifications.push({
                        level: 'critical',
                        title: box.name,
                        statusLabel: 'خطر',
                        message: `مستوى البطارية منخفض (${box.battery}%)`,
                        time: box.lastUpdate
                    });
                }
                if (box.status === 'disconnected') {
                    notifications.push({
                        level: 'warning',
                        title: box.name,
                        statusLabel: 'متوسط',
                        message: 'انقطع الاتصال مع الصندوق',
                        time: box.lastUpdate
                    });
                }
                if (box.temperature >= 28) {
                    notifications.push({
                        level: 'warning',
                        title: box.name,
                        statusLabel: 'متوسط',
                        message: `درجة الحرارة مرتفعة (${box.temperature}°م)`,
                        time: box.lastUpdate
                    });
                }
            });

            notifications.forEach(n => {
                const item = document.createElement('div');
                item.className = `notification-item ${n.level}`;
                item.innerHTML = `
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span>${n.title}</span>
                        <span class="notification-status ${n.level === 'critical' ? 'status-critical' : 'status-warning'}">${n.statusLabel}</span>
                    </div>
                    <p style="margin-top: 10px; font-size: 14px; color: #666;">${n.message}</p>
                    <p style="font-size: 12px; color: #999; margin-top: 5px;">${n.time}</p>
                `;
                notifList.appendChild(item);
            });

            // تحدّيث الشارة الجانبية
            const badge = document.getElementById('notifBadge');
            badge.textContent = notifications.length;
        }

        // تحديث الإحصائيات
        function updateStats() {
            const connectedBoxes = boxes.filter(box => box.status === 'connected').length;
            const disconnectedBoxes = boxes.filter(box => box.status === 'disconnected').length;
            const lowBatteryBoxes = boxes.filter(box => box.battery < 30).length;
            
            document.getElementById('totalBoxes').textContent = boxes.length;
            document.getElementById('connected').textContent = connectedBoxes;
            document.getElementById('disconnected').textContent = disconnectedBoxes;
            document.getElementById('newAlerts').textContent = lowBatteryBoxes + disconnectedBoxes;
        }

        // فتح نافذة إضافة صندوق
        function openAddModal() {
            editingBoxId = null;
            document.getElementById('modalTitle').textContent = 'إضافة صندوق جديد';
            document.getElementById('boxForm').reset();
            document.getElementById('boxModal').style.display = 'block';
        }

        // تعديل صندوق
        function editBox(id) {
            const box = boxes.find(b => b.id === id);
            if (box) {
                editingBoxId = id;
                document.getElementById('modalTitle').textContent = 'تعديل الصندوق';
                document.getElementById('boxName').value = box.name;
                document.getElementById('boxNumber').value = box.number;
                document.getElementById('boxLocation').value = box.location;
                document.getElementById('boxModal').style.display = 'block';
            }
        }

        // حذف صندوق
        function deleteBox(id) {
            if (confirm('هل أنت متأكد من حذف هذا الصندوق؟')) {
                boxes = boxes.filter(box => box.id !== id);
                renderBoxes();
            }
        }

        // إغلاق النافذة المنبثقة
        function closeModal() {
            document.getElementById('boxModal').style.display = 'none';
        }

        // حفظ الصندوق
        document.getElementById('boxForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('boxName').value;
            const number = document.getElementById('boxNumber').value;
            const location = document.getElementById('boxLocation').value;
            
            if (editingBoxId) {
                // تعديل صندوق موجود
                const boxIndex = boxes.findIndex(b => b.id === editingBoxId);
                if (boxIndex !== -1) {
                    boxes[boxIndex] = {
                        ...boxes[boxIndex],
                        name,
                        number,
                        location
                    };
                }
            } else {
                // إضافة صندوق جديد
                const nextId = boxes.length ? Math.max(...boxes.map(b => b.id)) + 1 : 1;
                boxes.push({
                    id: nextId,
                    name,
                    number,
                    location,
                    status: 'connected',
                    battery: Math.floor(Math.random() * 40) + 60, // بطارية عشوائية بين 60-100
                    humidity: Math.floor(Math.random() * 30) + 40, // رطوبة عشوائية بين 40-70
                    temperature: Math.floor(Math.random() * 15) + 18, // حرارة عشوائية بين 18-33
                    lastUpdate: 'الآن'
                });
            }
            
            renderBoxes();
            closeModal();
        });

        // إغلاق النافذة عند النقر خارجها
        window.onclick = function(event) {
            const modal = document.getElementById('boxModal');
            if (event.target === modal) {
                closeModal();
            }
        }

        // تحديث البيانات كل 30 ثانية (محاكاة)
        setInterval(() => {
            boxes.forEach(box => {
                if (box.status === 'connected') {
                    // تحديث عشوائي للبيانات
                    box.battery = Math.max(0, box.battery + Math.floor(Math.random() * 3) - 1);
                    box.humidity = Math.max(0, Math.min(100, box.humidity + Math.floor(Math.random() * 6) - 3));
                    box.temperature = Math.max(0, box.temperature + Math.floor(Math.random() * 4) - 2);
                    box.lastUpdate = 'الآن';
                }
            });
            renderBoxes();
        }, 30000);

        // عرض الصناديق عند تحميل الصفحة
        renderBoxes();