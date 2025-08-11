
        
        if ("Notification" in window && Notification.permission !== "granted") {
            Notification.requestPermission();
        }

        function setReminder() {
            const message = document.getElementById("message").value.trim();
            const hours = parseInt(document.getElementById("delayHours").value) || 0;
            const minutes = parseInt(document.getElementById("delayMin").value) || 0;
            const seconds = parseInt(document.getElementById("delaySec").value) || 0;

            const delay = (hours * 3600 + minutes * 60 + seconds) * 1000;

            if (!message || delay <= 0) {
                alert("Please enter a valid message and time!");
                return;
            }

            alert(`Reminder set! You will be notified in ${hours}h ${minutes}m ${seconds}s.`);

            setTimeout(() => {
                if (Notification.permission === "granted") {
                    new Notification("🔔 Reminder!", {
                        body: message,
                        icon: "https://cdn-icons-png.flaticon.com/512/1827/1827272.png"
                    });
                } else {
                    alert("Reminder: " + message);
                }
            }, delay);
        }
    