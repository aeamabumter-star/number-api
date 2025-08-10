http://localhost:3000/api/numberfact/trivia/42

 API : http://numbersapi.com 
פרויקט API עובדות על מספרים

תיאור הפרויקט
הפרויקט הוא API פשוט שמחזיר עובדות מעניינות על מספרים באמצעות השירות --> (http://numbersapi.com).

 --> איך להתקין ולהפעיל

1. התקן Node.js מהאתר הרשמי:
2. הורד או שכפל את קבצי הפרויקט למחשב שלך 
3. פתח טרמינל בתיקיית הפרויקט והרץ את הפקודה
npm install

4. להפעלת השרת, הרץ את הפקודה:  
npm start
--------- 
node server.js


איך להשתמש

- כדי לקבל עובדה על מספר מסוים, שלח בקשת GET לכתובת: 
//num 42:  
-  GET http://localhost:3000/api/numberfact/trivia/42