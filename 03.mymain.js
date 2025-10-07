$.ajax({
  // آدرس مقصد
  url: "server.php",

  // نوع درخواست (GET یا POST)
  type: "POST",

  // داده‌هایی که باید ارسال شوند
  data: {
    username: "Mehdi",
    age: 30
  },

  // نوع داده‌ای که انتظار داریم از سرور دریافت کنیم
  dataType: "json",

  // آیا درخواست به صورت غیرهمزمان باشد یا نه (پیش‌فرض true)
  async: true,

  // مدت زمان انتظار برای پاسخ (به میلی‌ثانیه)
  timeout: 5000,

  // قبل از ارسال درخواست اجرا می‌شود
  beforeSend: function(xhr) {
    console.log("در حال ارسال درخواست...");
    $("#loader").show();
  },

  // در صورت موفقیت اجرا می‌شود
  success: function(response, status, xhr) {
    console.log("پاسخ موفق:", response);
  },

  // در صورت خطا اجرا می‌شود
  error: function(xhr, status, error) {
    console.log("خطا:", status, error);
  },

  // چه موفق چه خطا، در پایان اجرا می‌شود
  complete: function(xhr, status) {
    console.log("درخواست پایان یافت. وضعیت:", status);
    $("#loader").hide();
  },

  // مدیریت کدهای وضعیت خاص
  statusCode: {
    404: function() {
      console.log("خطا 404: فایل پیدا نشد");
    },
    500: function() {
      console.log("خطا 500: مشکل سرور");
    }
  },

  // هدرهای سفارشی
  headers: {
    "X-Custom-Header": "MyValue"
  },

  // نوع محتوای ارسالی
  contentType: "application/x-www-form-urlencoded; charset=UTF-8",

  // پردازش خودکار داده‌ها (پیش‌فرض true)
  processData: true,

  // کش کردن پاسخ (پیش‌فرض true برای GET)
  cache: false
});
