import { lazy } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { CrashPage } from '@/pages/CrashPage'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'

// Each of these pages is a separate file that loads when it is first opened.
const CategoryPage = lazy(() => import('@/pages/CategoryPage'))
const NewsDetailPage = lazy(() => import('@/pages/NewsDetailPage'))
const SearchPage = lazy(() => import('@/pages/SearchPage'))
const BookmarksPage = lazy(() => import('@/pages/BookmarksPage'))
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'))
const TermsPage = lazy(() => import('@/pages/TermsPage'))

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <CrashPage />,
    children: [
      {
        // Inside the layout, so the header still works when a page crashes.
        errorElement: <CrashPage />,
        children: [
          { path: '/', element: <HomePage /> },
          { path: '/category/:slug', element: <CategoryPage /> },
          { path: '/news/:id', element: <NewsDetailPage /> },
          { path: '/search', element: <SearchPage /> },
          { path: '/bookmarks', element: <BookmarksPage /> },
          { path: '/privacy', element: <PrivacyPage /> },
          { path: '/terms', element: <TermsPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}
