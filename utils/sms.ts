import twilio from 'twilio';

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function sendOrderSMS(order: any) {
  try {
    // First, verify account status
    const account = await client.api.accounts(process.env.TWILIO_ACCOUNT_SID).fetch();
    console.log('Account Status:', account.status);

    // Then check phone number capabilities
    const phone = await client.incomingPhoneNumbers
      .list({phoneNumber: process.env.TWILIO_PHONE_NUMBER});
    console.log('Phone Capabilities:', phone[0]?.capabilities);

    let toNumber = process.env.ADMIN_PHONE_NUMBER?.replace(/\s+/g, '');
    let fromNumber = process.env.TWILIO_PHONE_NUMBER?.replace(/\s+/g, '');

    if (!toNumber || !fromNumber) {
      throw new Error('Invalid phone numbers');
    }

    const message = `
New Order: ${order.orderNumber}
Total Paid: ${order.summary.total} AED
Location GMaps: https://www.google.com/maps?q=${order.customerDetails.latitude},${order.customerDetails.longitude}
Customer Name: ${order.customerDetails.name}
Phone: ${order.customerDetails.phoneNumber}
Room No: ${order.customerDetails.roomNo || 'N/A'}
`.trim();

    const response = await client.messages.create({
      body: message,
      from: fromNumber,
      to: toNumber
    });

    console.log('SMS sent successfully. SID:', response.sid);
    return true;
  } catch (error: any) {
    console.error('SMS sending failed:', error);
    console.error('Error Code:', error.code);
    console.error('Error Message:', error.message);
    if (error.code === 21612) {
      console.error('Number verification required or account restrictions apply.');
      console.error('Please check:');
      console.error('1. Account is upgraded from trial');
      console.error('2. Geographic permissions are enabled for UAE');
      console.error('3. Twilio number has SMS capabilities');
    }
    return false;
  }
} 