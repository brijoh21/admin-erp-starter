export async function sendWhatsAppNotification(order: any) {
  try {
    const url = `https://graph.facebook.com/v17.0/461059947099760/messages`;
    const restaurantNumber = "971524375237";
    
    // Log the entire order object to see its structure
    console.log('Full order object:', JSON.stringify(order, null, 2));

    // Format order items
    const itemsList = order.items.map((item: any) => 
      `[*${item.quantity}x*] ${item.name} - ${(item.price * item.quantity).toFixed(2)} AED`
    ).join('\n');

    // Format date with specific timezone (UAE)
    const orderDate = new Date().toLocaleString('en-US', {
      timeZone: 'Asia/Dubai',
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    // Get customer details with proper fallbacks
    const customerDetails = order.customerDetails || {};
    const deliveryAddress = customerDetails.address || 'N/A';
    const buildingName = customerDetails.buildingName || 'N/A';
    const roomNumber = customerDetails.roomNumber || 'N/A';

    // Format phone number - check both phone and phoneNumber fields
    let phoneNumber = customerDetails.phoneNumber || '';
    
    // Clean and format the phone number
    if (phoneNumber) {
      // Remove any prefix variations
      phoneNumber = phoneNumber.replace(/^\+971|^971|^00971|^0/, '');
      // Remove any non-digits
      phoneNumber = phoneNumber.replace(/\D/g, '');
    }
    
    // Add the prefix if it's a valid number (9 digits)
    const formattedPhone = phoneNumber.length === 9 ? `+971${phoneNumber}` : 'N/A';

    console.log('Processing phone number:', {
      original: customerDetails.phoneNumber,
      cleaned: phoneNumber,
      formatted: formattedPhone,
      customerDetails: JSON.stringify(customerDetails, null, 2)
    });

    // Restaurant notification message
    const restaurantMessage = `*CHEF IRINA RESTAURANT*
─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─

*NEW ORDER RECEIVED*
Order #: ${order.orderNumber}
Payment: *${order.paymentMethod === 'CARD' ? 'CARD PAYMENT' : 'CASH ON DELIVERY'}*
Date: ${orderDate}

*CUSTOMER DETAILS*
─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─
• Name: ${customerDetails.name || 'N/A'}
• Phone: ${formattedPhone}
• Building: ${buildingName}
• Room No: ${roomNumber}
• Address: ${deliveryAddress}

🛍️ *ORDER ITEMS*
─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─
${itemsList}

*ORDER SUMMARY*
─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─
• Subtotal: ${order.summary.subtotal.toFixed(2)} AED
• VAT (5%): ${order.summary.vat.toFixed(2)} AED
• Service: ${order.summary.serviceCharge.toFixed(2)} AED
• Discount: ${order.summary.discount ? order.summary.discount.toFixed(2) : '0.00'} AED
─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─
*TOTAL: ${order.summary.total.toFixed(2)} AED*

📍 *DELIVERY LOCATION*
${deliveryAddress}
${customerDetails.latitude && customerDetails.longitude ? 
  `https://www.google.com/maps?q=${customerDetails.latitude},${customerDetails.longitude}` : 
  'Location link not available'}`.trim();

    console.log('Sending message to WhatsApp:', {
      to: restaurantNumber,
      messageLength: restaurantMessage.length,
      customerDetails: {
        phone: formattedPhone,
        address: deliveryAddress,
        building: buildingName,
        room: roomNumber
      }
    });

    // First, send the text message with order details
    const textMessageResponse = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: restaurantNumber,
        type: "text",
        text: {
          preview_url: true,
          body: restaurantMessage
        }
      })
    });

    const textMessageData = await textMessageResponse.json();
    console.log('Text message response:', textMessageData);

    if (!textMessageResponse.ok) {
      throw new Error(`Failed to send text message: ${JSON.stringify(textMessageData)}`);
    }

    // Then send images for each food item
    for (const item of order.items) {
      if (item.image) {
        try {
          // Make sure we're using HTTPS
          let imageUrl = item.image;
          if (!imageUrl.startsWith('https://')) {
            imageUrl = imageUrl.replace('http://', 'https://');
          }
          
          const imageResponse = await fetch(url, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              messaging_product: "whatsapp",
              to: restaurantNumber,
              type: "image",
              image: {
                link: imageUrl,
                caption: `${item.quantity}x ${item.name} - ${(item.price * item.quantity).toFixed(2)} AED`
              }
            })
          });

          const imageData = await imageResponse.json();
          console.log('Image message response:', imageData);

          if (!imageResponse.ok) {
            throw new Error(`Failed to send image: ${JSON.stringify(imageData)}`);
          }

          // Add delay between messages
          await new Promise(resolve => setTimeout(resolve, 1000));
        } catch (imageError) {
          console.error('Error sending image:', {
            error: imageError,
            item: item,
            imageUrl: item.image
          });
          // Continue with other images even if one fails
        }
      }
    }

    return true;
  } catch (error) {
    console.error('WhatsApp notification failed:', error);
    throw error;
  }
} 