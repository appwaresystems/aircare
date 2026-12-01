import './globals.css';
export const metadata = {
  title: 'olvexa.site — сервис кондиционеров в Москве и Подмосковье',
  description: 'Установка, ремонт, замена, чистка и обслуживание кондиционеров в Москве и Московской области. Консультация и помощь с выбором техники.',
};
export default function RootLayout({ children }) {
  return <html lang="ru"><body>{children}</body></html>;
}
