import { styled } from '@linaria/react';
import { useLingui } from '@lingui/react/macro';
import { IconLayoutSidebar } from 'twenty-ui/icon';
import { themeCssVariables, useTheme } from 'twenty-ui/theme';

import { EmptyState } from '@/ui/feedback/empty-state/components/EmptyState';

const StyledContainer = styled.div`
  box-sizing: border-box;
  height: 100%;
  padding: 0 ${themeCssVariables.spacing[4]};
`;

export const MainNavigationDrawerEmptyState = () => {
  const { t } = useLingui();
  const theme = useTheme();

  return (
    <StyledContainer>
      <EmptyState.Root>
        <IconLayoutSidebar
          size={theme.icon.size.xl}
          stroke={theme.icon.stroke.sm}
          color={theme.font.color.tertiary}
        />
        <EmptyState.Content>
          <EmptyState.Title>{t`Nothing in your sidebar`}</EmptyState.Title>
          <EmptyState.Description>
            {t`Ask an admin to share a tab with your role.`}
          </EmptyState.Description>
        </EmptyState.Content>
      </EmptyState.Root>
    </StyledContainer>
  );
};
