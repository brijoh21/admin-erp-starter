# Custom Modal Components

## Overview
We've replaced the default JavaScript `confirm()` dialogs with beautiful custom modal components that match the admin interface design.

## Components

### ConfirmModal
A reusable confirmation modal with different types and loading states.

**Location**: `components/ui/ConfirmModal.tsx`

**Features**:
- 4 different types: `warning`, `danger`, `info`, `success`
- Loading state with spinner
- Backdrop blur effect
- Smooth animations
- Proper focus management
- Keyboard accessibility

**Props**:
```typescript
interface ConfirmModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmText?: string // Default: "Confirm"
  cancelText?: string  // Default: "Cancel"
  type?: 'warning' | 'danger' | 'info' | 'success' // Default: "warning"
  loading?: boolean    // Default: false
}
```

### useConfirmModal Hook
A custom hook for easy modal management.

**Location**: `hooks/useConfirmModal.ts`

**Usage**:
```typescript
import { useConfirmModal } from '@/hooks/useConfirmModal'

function MyComponent() {
  const confirmModal = useConfirmModal()

  const handleDelete = async () => {
    const confirmed = await confirmModal.confirm({
      title: 'Delete Item',
      message: 'Are you sure you want to delete this item? This action cannot be undone.',
      confirmText: 'Delete',
      cancelText: 'Cancel',
      type: 'danger'
    })

    if (confirmed) {
      // Perform delete action
    }
  }

  return (
    <>
      <button onClick={handleDelete}>Delete</button>
      
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={confirmModal.handleCancel}
        onConfirm={confirmModal.handleConfirm}
        title={confirmModal.options.title}
        message={confirmModal.options.message}
        confirmText={confirmModal.options.confirmText}
        cancelText={confirmModal.options.cancelText}
        type={confirmModal.options.type}
        loading={confirmModal.loading}
      />
    </>
  )
}
```

## Modal Types

### Warning (Default)
- **Icon**: ⚠️ AlertTriangle
- **Color**: Amber
- **Use case**: General confirmations

### Danger
- **Icon**: ❌ XCircle  
- **Color**: Red
- **Use case**: Destructive actions (delete, remove)

### Info
- **Icon**: ℹ️ Info
- **Color**: Blue
- **Use case**: Information confirmations (AI translation start)

### Success
- **Icon**: ✅ CheckCircle
- **Color**: Green
- **Use case**: Success confirmations (operation completed)

## Implementation Examples

### AI Translation Confirmation
```typescript
const confirmed = await confirmModal.confirm({
  title: 'AI Translation',
  message: `Are you sure you want to AI translate all missing translations to ${language.name}? This may take several minutes and will process in batches of 25.`,
  confirmText: 'Start Translation',
  cancelText: 'Cancel',
  type: 'info'
})
```

### Delete Confirmation
```typescript
const confirmed = await confirmModal.confirm({
  title: 'Delete Language',
  message: `Are you sure you want to delete "${language.name}"? This will also delete all translations for this language and cannot be undone.`,
  confirmText: 'Delete',
  cancelText: 'Cancel',
  type: 'danger'
})
```

### Logout Confirmation
```typescript
const confirmed = await confirmModal.confirm({
  title: 'Logout Confirmation',
  message: 'Are you sure you want to logout? You will need to sign in again to access the admin panel.',
  confirmText: 'Logout',
  cancelText: 'Cancel',
  type: 'warning'
})
```

## Benefits

1. **Consistent Design**: Matches your admin interface perfectly
2. **Better UX**: Smooth animations and loading states
3. **Accessibility**: Proper focus management and keyboard support
4. **Flexibility**: Different types for different use cases
5. **Reusable**: Easy to use across the entire application
6. **Modern**: No more ugly default browser dialogs!

## Files Updated

- `components/ui/ConfirmModal.tsx` - Main modal component
- `hooks/useConfirmModal.ts` - Custom hook for modal management  
- `components/admin/languages/LanguagesTable.tsx` - Updated to use custom modals
- `components/admin/DashboardHeader.tsx` - Updated logout confirmation
