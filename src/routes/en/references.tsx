import { createFileRoute } from '@tanstack/react-router';
import { ReferencesPage } from '@/components/mucliva/references';
import { referencesHead, validateReferencesSearch } from '@/lib/references';
export const Route = createFileRoute('/en/references')({
 validateSearch: validateReferencesSearch,
 head: () => referencesHead('en'),
 component: ReferencesRoute,
});
function ReferencesRoute() {
 const search = Route.useSearch();
 const navigate = Route.useNavigate();
 return <ReferencesPage search={search} onChange={next => void navigate({ to: '.', search: next, resetScroll: false })} />;
}
