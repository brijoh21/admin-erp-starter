'use client'

import React, { useMemo, useState } from 'react'
import Table from '../../common/Table'
import { Badge } from '../../ui/Badge'
import { Eye, Edit, Trash2 } from 'lucide-react'

type TranslationRow = {
  id: string
  key: string
  group: string
  status: 'Complete' | 'In Progress'
  ar: string
  en: string
  fr: string
  ru: string
}

export default function TranslationsTable() {
  // Dummy rows to match the design. We will not fetch any data.
  const allRows: TranslationRow[] = [
    { id: '1', key: 'action.add', group: 'actions', status: 'Complete', ar: 'إضافة', en: 'Add', fr: 'Ajouter', ru: 'Добавить' },
    { id: '2', key: 'action.cancel', group: 'actions', status: 'Complete', ar: 'إلغاء', en: 'Cancel', fr: 'Annuler', ru: 'Отмена' },
    { id: '3', key: 'action.delete', group: 'general', status: 'Complete', ar: 'حذف', en: 'Delete', fr: 'Supprimer', ru: 'Удалить' },
    { id: '4', key: 'action.edit', group: 'actions', status: 'Complete', ar: 'تعديل', en: 'Edit', fr: 'Modifier', ru: 'Редактировать' },
    { id: '5', key: 'action.export', group: 'general', status: 'Complete', ar: 'تصدير', en: 'Export', fr: 'Exporter', ru: 'Экспорт' },
    { id: '6', key: 'action.import', group: 'general', status: 'Complete', ar: 'استيراد', en: 'Import', fr: 'Importer', ru: 'Импорт' },
    { id: '7', key: 'action.save', group: 'actions', status: 'Complete', ar: 'حفظ', en: 'Save', fr: 'Sauvegarder', ru: 'Сохранить' },
    { id: '8', key: 'action.search', group: 'general', status: 'Complete', ar: 'بحث', en: 'Search', fr: 'Rechercher', ru: 'Поиск' },
    { id: '9', key: 'action.filter', group: 'general', status: 'Complete', ar: 'تصفية', en: 'Filter', fr: 'Filtrer', ru: 'Фильтр' },
    { id: '10', key: 'action.print', group: 'general', status: 'Complete', ar: 'طباعة', en: 'Print', fr: 'Imprimer', ru: 'Печать' },
    { id: '11', key: 'status.active', group: 'status', status: 'Complete', ar: 'نشط', en: 'Active', fr: 'Actif', ru: 'Активный' },
    { id: '12', key: 'status.inactive', group: 'status', status: 'Complete', ar: 'غير نشط', en: 'Inactive', fr: 'Inactif', ru: 'Неактивный' },
    { id: '13', key: 'status.pending', group: 'status', status: 'Complete', ar: 'في الانتظار', en: 'Pending', fr: 'En attente', ru: 'В ожидании' },
    { id: '14', key: 'status.completed', group: 'status', status: 'Complete', ar: 'مكتمل', en: 'Completed', fr: 'Terminé', ru: 'Завершено' },
    { id: '15', key: 'nav.dashboard', group: 'navigation', status: 'Complete', ar: 'لوحة التحكم', en: 'Dashboard', fr: 'Tableau de bord', ru: 'Панель управления' },
    { id: '16', key: 'nav.products', group: 'navigation', status: 'Complete', ar: 'المنتجات', en: 'Products', fr: 'Produits', ru: 'Продукты' },
    { id: '17', key: 'nav.users', group: 'navigation', status: 'Complete', ar: 'المستخدمون', en: 'Users', fr: 'Utilisateurs', ru: 'Пользователи' },
    { id: '18', key: 'nav.settings', group: 'navigation', status: 'Complete', ar: 'الإعدادات', en: 'Settings', fr: 'Paramètres', ru: 'Настройки' },
    { id: '19', key: 'form.name', group: 'forms', status: 'Complete', ar: 'الاسم', en: 'Name', fr: 'Nom', ru: 'Имя' },
    { id: '20', key: 'form.email', group: 'forms', status: 'Complete', ar: 'البريد الإلكتروني', en: 'Email', fr: 'E-mail', ru: 'Электронная почта' },
    { id: '21', key: 'form.password', group: 'forms', status: 'Complete', ar: 'كلمة المرور', en: 'Password', fr: 'Mot de passe', ru: 'Пароль' },
    { id: '22', key: 'form.phone', group: 'forms', status: 'Complete', ar: 'الهاتف', en: 'Phone', fr: 'Téléphone', ru: 'Телефон' },
    { id: '23', key: 'form.address', group: 'forms', status: 'Complete', ar: 'العنوان', en: 'Address', fr: 'Adresse', ru: 'Адрес' },
    { id: '24', key: 'form.submit', group: 'forms', status: 'Complete', ar: 'إرسال', en: 'Submit', fr: 'Soumettre', ru: 'Отправить' },
    { id: '25', key: 'form.reset', group: 'forms', status: 'Complete', ar: 'إعادة تعيين', en: 'Reset', fr: 'Réinitialiser', ru: 'Сбросить' },
    { id: '26', key: 'message.success', group: 'messages', status: 'Complete', ar: 'نجح', en: 'Success', fr: 'Succès', ru: 'Успех' },
    { id: '27', key: 'message.error', group: 'messages', status: 'Complete', ar: 'خطأ', en: 'Error', fr: 'Erreur', ru: 'Ошибка' },
    { id: '28', key: 'message.warning', group: 'messages', status: 'Complete', ar: 'تحذير', en: 'Warning', fr: 'Avertissement', ru: 'Предупреждение' },
    { id: '29', key: 'message.info', group: 'messages', status: 'Complete', ar: 'معلومات', en: 'Info', fr: 'Information', ru: 'Информация' },
    { id: '30', key: 'time.today', group: 'time', status: 'Complete', ar: 'اليوم', en: 'Today', fr: 'Aujourd\'hui', ru: 'Сегодня' },
    { id: '31', key: 'time.yesterday', group: 'time', status: 'Complete', ar: 'أمس', en: 'Yesterday', fr: 'Hier', ru: 'Вчера' },
    { id: '32', key: 'time.tomorrow', group: 'time', status: 'Complete', ar: 'غدا', en: 'Tomorrow', fr: 'Demain', ru: 'Завтра' },
    { id: '33', key: 'time.week', group: 'time', status: 'Complete', ar: 'أسبوع', en: 'Week', fr: 'Semaine', ru: 'Неделя' },
    { id: '34', key: 'time.month', group: 'time', status: 'Complete', ar: 'شهر', en: 'Month', fr: 'Mois', ru: 'Месяц' },
    { id: '35', key: 'time.year', group: 'time', status: 'Complete', ar: 'سنة', en: 'Year', fr: 'Année', ru: 'Год' },
    { id: '36', key: 'common.yes', group: 'common', status: 'Complete', ar: 'نعم', en: 'Yes', fr: 'Oui', ru: 'Да' },
    { id: '37', key: 'common.no', group: 'common', status: 'Complete', ar: 'لا', en: 'No', fr: 'Non', ru: 'Нет' },
    { id: '38', key: 'common.ok', group: 'common', status: 'Complete', ar: 'موافق', en: 'OK', fr: 'OK', ru: 'ОК' },
    { id: '39', key: 'common.cancel', group: 'common', status: 'Complete', ar: 'إلغاء', en: 'Cancel', fr: 'Annuler', ru: 'Отмена' },
    { id: '40', key: 'common.close', group: 'common', status: 'Complete', ar: 'إغلاق', en: 'Close', fr: 'Fermer', ru: 'Закрыть' },
    { id: '41', key: 'common.open', group: 'common', status: 'Complete', ar: 'فتح', en: 'Open', fr: 'Ouvrir', ru: 'Открыть' },
    { id: '42', key: 'common.loading', group: 'common', status: 'Complete', ar: 'جاري التحميل', en: 'Loading', fr: 'Chargement', ru: 'Загрузка' },
    { id: '43', key: 'common.please_wait', group: 'common', status: 'Complete', ar: 'يرجى الانتظار', en: 'Please wait', fr: 'Veuillez patienter', ru: 'Пожалуйста, подождите' },
    { id: '44', key: 'common.total', group: 'common', status: 'Complete', ar: 'المجموع', en: 'Total', fr: 'Total', ru: 'Итого' },
    { id: '45', key: 'common.subtotal', group: 'common', status: 'Complete', ar: 'المجموع الفرعي', en: 'Subtotal', fr: 'Sous-total', ru: 'Промежуточный итог' },
    { id: '46', key: 'common.discount', group: 'common', status: 'Complete', ar: 'خصم', en: 'Discount', fr: 'Remise', ru: 'Скидка' },
    { id: '47', key: 'common.tax', group: 'common', status: 'Complete', ar: 'ضريبة', en: 'Tax', fr: 'Taxe', ru: 'Налог' },
    { id: '48', key: 'common.price', group: 'common', status: 'Complete', ar: 'السعر', en: 'Price', fr: 'Prix', ru: 'Цена' },
    { id: '49', key: 'common.quantity', group: 'common', status: 'Complete', ar: 'الكمية', en: 'Quantity', fr: 'Quantité', ru: 'Количество' },
    { id: '50', key: 'common.description', group: 'common', status: 'Complete', ar: 'الوصف', en: 'Description', fr: 'Description', ru: 'Описание' },
    { id: '51', key: 'common.notes', group: 'common', status: 'Complete', ar: 'ملاحظات', en: 'Notes', fr: 'Notes', ru: 'Примечания' }
  ]

  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(25)

  const totalItems = allRows.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const start = (currentPage - 1) * itemsPerPage
  const pageRows = allRows.slice(start, start + itemsPerPage)

  return (
    <>
    <Table<TranslationRow>
      columns={[
        {
          accessor: 'key',
          header: 'Translation Key',
          priority: 9,
          sticky: false,
          cell: (row: TranslationRow) => (
            <div className="flex items-center gap-3">
              <div className="flex flex-col">
                <div className="text-sm font-medium text-gray-900">{row.key}</div>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="blue">{row.group}</Badge>
                  <Badge variant="success">{row.status}</Badge>
                </div>
              </div>
            </div>
          )
        },
        {
          accessor: 'en',
          header: '🇺🇸 English',
          priority: 8,
          cell: (row: TranslationRow) => (
            <div className="text-sm text-gray-900">{row.en}</div>
          )
        },
        {
          accessor: 'ar',
          header: '🇸🇦 Arabic',
          priority: 8,
          cell: (row: TranslationRow) => (
            <div className="text-sm text-gray-900">{row.ar}</div>
          )
        },
        {
          accessor: 'fr',
          header: '🇫🇷 French',
          priority: 8,
          cell: (row: TranslationRow) => (
            <div className="text-sm text-gray-900">{row.fr}</div>
          )
        },
        {
          accessor: 'ru',
          header: '🇷🇺 Russian',
          priority: 8,
          cell: (row: TranslationRow) => (
            <div className="text-sm text-gray-900">{row.ru}</div>
          )
        }
      ]}
      data={pageRows}
      showRowSelector={true}
      showSerialNumber={true}
      rowIdAccessor="id"
      horizontalScroll={true}
      responsiveBreakpoint="lg"
      showExportButtons={false}
      showAddButton={false}
      actions={[
        {
          icon: <Eye className="h-4 w-4" />,
          label: 'View Details',
          onClick: () => {}
        },
        {
          icon: <Edit className="h-4 w-4" />,
          label: 'Edit',
          onClick: () => {}
        },
        {
          icon: <Trash2 className="h-4 w-4" />,
          label: 'Delete',
          onClick: () => {}
        }
      ]}
      pagination={{
        currentPage,
        totalPages,
        totalItems,
        itemsPerPage,
        onPageChange: setCurrentPage,
        onItemsPerPageChange: setItemsPerPage,
        itemsPerPageOptions: [25, 50, 100, 250, 500]
      }}
      onItemsPerPageChange={setItemsPerPage}
      itemsPerPageOptions={[25, 50, 100, 250, 500]}
      emptyMessage="No translations yet"
    />
    </>
  )
}
