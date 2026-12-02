import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { Imagens } from "../../assets";
import ThemeToggle from "../ThemeToggle";

import {
  FaHome,
  FaPlus,
  FaUserCircle,
  FaSignOutAlt,
  FaSignInAlt,
  FaUserPlus,
  FaTimes,
  FaArrowLeft,
} from "react-icons/fa";

import {
  Container,
  HeaderContent,
  BrandContainer,
  BrandLink,
  LogoImage,
  CenteredLogoWrapper,
  BackButton,
  ActionGroup,
  PrimaryActionLink,
  SecondaryActionLink,
  ProfilePill,
  LogoutBtn,
  MobileTrigger,
  HamburgerBtn,
  Overlay,
  MobileDrawer,
  MobileHeader,
  CloseBtn,
  MobileUserCard,
  UserAvatar,
  UserDetails,
  UserName,
  UserEmail,
  MobileNavList,
  MobileNavItem,
  MobileFooter,
  MobileThemeRow,
} from "./styles";

export default function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/signup";

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 820) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const getUserInitials = (name?: string) => {
    if (!name) return "HB";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <>
      <Container>
        <HeaderContent>
          {isAuthPage ? (
            <>
              {}
              <BackButton to="/" title="Voltar para a página inicial">
                <FaArrowLeft size={13} />
                <span>Voltar</span>
              </BackButton>

              {}
              <CenteredLogoWrapper to="/" title="HackaBuild">
                <LogoImage src={Imagens.logo} alt="HackaBuild Logo" />
              </CenteredLogoWrapper>

              {}
              <ActionGroup>
                <ThemeToggle />
                {location.pathname === "/login" ? (
                  <SecondaryActionLink to="/signup">
                    Criar Conta
                  </SecondaryActionLink>
                ) : (
                  <SecondaryActionLink to="/login">Entrar</SecondaryActionLink>
                )}
              </ActionGroup>

              {}
              <MobileTrigger>
                <ThemeToggle />
                {location.pathname === "/login" ? (
                  <SecondaryActionLink
                    to="/signup"
                    style={{ padding: "0.35rem 0.75rem", fontSize: "0.8rem" }}
                  >
                    Criar Conta
                  </SecondaryActionLink>
                ) : (
                  <SecondaryActionLink
                    to="/login"
                    style={{ padding: "0.35rem 0.75rem", fontSize: "0.8rem" }}
                  >
                    Entrar
                  </SecondaryActionLink>
                )}
              </MobileTrigger>
            </>
          ) : (
            <>
              {}
              <BrandContainer>
                <BrandLink
                  to={isAuthenticated ? "/home" : "/"}
                  title="HackaBuild"
                >
                  <LogoImage src={Imagens.logo} alt="HackaBuild Logo" />
                </BrandLink>
              </BrandContainer>

              {}
              <ActionGroup>
                <ThemeToggle />

                {isAuthenticated ? (
                  <>
                    <ProfilePill
                      to="/profile"
                      $active={location.pathname === "/profile"}
                      title="Meu Perfil"
                    >
                      <FaUserCircle size={17} />
                      <span>
                        {user?.name ? user.name.split(" ")[0] : "Perfil"}
                      </span>
                    </ProfilePill>

                    <LogoutBtn onClick={logout} title="Encerrar sessão">
                      <FaSignOutAlt size={13} />
                      <span>Sair</span>
                    </LogoutBtn>
                  </>
                ) : (
                  <>
                    <SecondaryActionLink to="/login">
                      Entrar
                    </SecondaryActionLink>
                    <PrimaryActionLink to="/signup">
                      Cadastrar
                    </PrimaryActionLink>
                  </>
                )}
              </ActionGroup>

              {}
              <MobileTrigger>
                <ThemeToggle />
                <HamburgerBtn
                  $isOpen={isMenuOpen}
                  onClick={toggleMenu}
                  aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
                >
                  <span></span>
                  <span></span>
                  <span></span>
                </HamburgerBtn>
              </MobileTrigger>
            </>
          )}
        </HeaderContent>
      </Container>

      {}
      {!isAuthPage && (
        <>
          <Overlay $isOpen={isMenuOpen} onClick={closeMenu} />

          <MobileDrawer $isOpen={isMenuOpen} role="dialog" aria-modal="true">
            <MobileHeader>
              <BrandLink
                to={isAuthenticated ? "/home" : "/"}
                onClick={closeMenu}
              >
                <LogoImage src={Imagens.logo} alt="HackaBuild Logo" />
              </BrandLink>
              <CloseBtn onClick={closeMenu} aria-label="Fechar menu">
                <FaTimes size={16} />
              </CloseBtn>
            </MobileHeader>

            {isAuthenticated && (
              <MobileUserCard>
                <UserAvatar>{getUserInitials(user?.name)}</UserAvatar>
                <UserDetails>
                  <UserName>{user?.name || "Usuário"}</UserName>
                  <UserEmail>{user?.email || "Conectado"}</UserEmail>
                </UserDetails>
              </MobileUserCard>
            )}

            <MobileNavList>
              {isAuthenticated ? (
                <>
                  <MobileNavItem
                    to="/home"
                    $active={location.pathname === "/home"}
                    onClick={closeMenu}
                  >
                    <FaHome />
                    <span>Início</span>
                  </MobileNavItem>
                  <MobileNavItem
                    to="/projects/new"
                    $active={location.pathname === "/projects/new"}
                    onClick={closeMenu}
                  >
                    <FaPlus />
                    <span>Novo Projeto</span>
                  </MobileNavItem>
                  <MobileNavItem
                    to="/profile"
                    $active={location.pathname === "/profile"}
                    onClick={closeMenu}
                  >
                    <FaUserCircle />
                    <span>Meu Perfil</span>
                  </MobileNavItem>
                </>
              ) : (
                <>
                  <MobileNavItem
                    to="/"
                    $active={location.pathname === "/"}
                    onClick={closeMenu}
                  >
                    <FaHome />
                    <span>Página Inicial</span>
                  </MobileNavItem>
                  <MobileNavItem
                    to="/login"
                    $active={location.pathname === "/login"}
                    onClick={closeMenu}
                  >
                    <FaSignInAlt />
                    <span>Entrar</span>
                  </MobileNavItem>
                  <MobileNavItem
                    to="/signup"
                    $active={location.pathname === "/signup"}
                    onClick={closeMenu}
                  >
                    <FaUserPlus />
                    <span>Criar Conta</span>
                  </MobileNavItem>
                </>
              )}
            </MobileNavList>

            <MobileFooter>
              <MobileThemeRow>
                <span>Alternar Tema Visual</span>
                <ThemeToggle />
              </MobileThemeRow>

              {isAuthenticated && (
                <LogoutBtn
                  style={{ justifyContent: "center", padding: "0.65rem 1rem" }}
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                >
                  <FaSignOutAlt size={14} />
                  <span>Sair da Conta</span>
                </LogoutBtn>
              )}
            </MobileFooter>
          </MobileDrawer>
        </>
      )}
    </>
  );
}
