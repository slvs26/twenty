import { NavigationMenuItemType } from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';

import { navigationMenuItemsSelector } from '@/navigation-menu-item/common/states/navigationMenuItemsSelector';
import { isHomeNavigationMenuTab } from '@/navigation-menu-item/common/utils/isHomeNavigationMenuTab';
import { useHomeNavigationMenuTab } from '@/navigation-menu-item/display/hooks/useHomeNavigationMenuTab';
import { useWorkspaceNavigationMenuContainers } from '@/navigation-menu-item/display/hooks/useWorkspaceNavigationMenuContainers';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';

export const useIsHomeNavigationMenuTabHidden = () => {
  const navigationMenuItems = useAtomStateValue(navigationMenuItemsSelector);
  const { homeNavigationMenuTab } = useHomeNavigationMenuTab();
  const navigationMenuTabs = useWorkspaceNavigationMenuContainers({
    type: NavigationMenuItemType.TAB,
    containerId: null,
  });

  return (
    !isDefined(homeNavigationMenuTab) &&
    navigationMenuItems.some(isHomeNavigationMenuTab) &&
    navigationMenuTabs.length > 0
  );
};
