# Translation API Testing Guide

## Fixed Issues

### 1. ✅ Connection Timeout Errors
- **Problem**: OpenRouter API was timing out with `UND_ERR_CONNECT_TIMEOUT`
- **Solution**: Added fallback system with multiple AI APIs and proper timeout handling

### 2. ✅ API Fallback System
- **Primary**: OpenAI (gpt-4o-mini) - 30s timeout
- **Secondary**: DeepSeek (deepseek-chat) - 45s timeout  
- **Tertiary**: OpenRouter (deepseek/deepseek-chat) - 60s timeout

### 3. ✅ Smart Translation Filtering
- **Problem**: Was trying to translate already translated words
- **Solution**: Now properly skips translations that exist AND have non-empty values
- **Logic**: Only translates if translation doesn't exist OR exists but is empty

### 4. ✅ Better Error Handling
- **Retry Logic**: Automatically tries next API if one fails
- **Progress Updates**: Real-time error reporting in the UI
- **Smart Stopping**: Stops if more than 50% of batches fail
- **Longer Delays**: 2-second delays between batches to avoid rate limits

## API Configuration

```typescript
// APIs are tried in this order:
1. OpenAI (fastest, most reliable)
2. DeepSeek (good backup)
3. OpenRouter (last resort)

// Only APIs with valid keys are included
```

## Testing Steps

### 1. Check Available APIs
When you start a translation, the success modal will show which APIs are available.

### 2. Monitor Progress
- Watch the circular progress bar in the dashboard header
- Check browser console for detailed logs
- Progress updates every 2 seconds

### 3. Verify Skipping Logic
- Try translating the same language twice
- Second attempt should show "All translations already exist"
- Or show fewer translations if some are missing

## Console Output Example

```
Starting AI translation for Spanish (es)
Found 150 English translations
Found 24 existing translations for Spanish
126 translations need to be processed
Processing batch 1/6 of 25 translations for Spanish...
Attempting translation with OpenAI...
Successfully translated with OpenAI
Processing batch 2/6 of 25 translations for Spanish...
```

## Error Recovery

If OpenAI fails:
```
OpenAI translation failed: Request timeout after 30000ms
Trying next API...
Attempting translation with DeepSeek...
Successfully translated with DeepSeek
```

## Key Improvements

1. **No More Timeouts**: Multiple APIs with increasing timeout limits
2. **Smart Filtering**: Won't re-translate existing content
3. **Better UX**: Clear progress updates and error messages
4. **Resilient**: Continues working even if one API fails
5. **Efficient**: Longer delays prevent rate limiting

## Environment Variables Required

At least one of these must be set:
- `OPENAI_API_KEY`
- `DEEPSEEK_API_KEY` 
- `OPENROUTER_API_KEY`

The system will automatically use whichever keys are available.
