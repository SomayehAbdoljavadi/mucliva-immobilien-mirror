import { createFileRoute } from '@tanstack/react-router';
import { ReferencesPage } from '@/components/mucliva/references';
import { referencesHead, validateReferencesSearch } from '@/lib/references';
export const Route = createFileRoute('/referenzen')({
 validateSearch: validateReferencesSearch,
 head: () => referencesHead('de'),
 component: ReferencesRoute,
});
function ReferencesRoute() {
 const search = Route.useSearch();
 const navigate = Route.useNavigate();
 return <ReferencesPage search={search} onChange={next => void navigate({ to: '.', search: next, resetScroll: false })} />;
}
