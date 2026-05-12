import { StyleSheet } from "react-native";

// tokens

export const light = {
  bg: "#FFF5FE",
  surface: "#FFFFFF",
  border: "#F0C6F5",
  text: "#2D0A3A",
  textSecondary: "#6B3A7A",
  textTertiary: "#9A6AAA",
  accent: "#FFA3F9",
  accentLight: "#F9E8FF",
  accentText: "#FFFFFF",
  placeholder: "#D4A8DA",
  shadow: "#2D0A3A",
  // card palette .. rotates per index
  cards: ["#F9E8FF", "#FFD6EE", "#EDD6FF", "#FFE8F5", "#F0D6FF"],
  cardText: "#2D0A3A",
};

export const dark = {
  bg: "#1C1A2E",
  surface: "#2D2B3D",
  border: "#3D3A52",
  text: "#F0EEF8",
  textSecondary: "#A8A4C0",
  textTertiary: "#6B6880",
  accent: "#9D6FFF",
  accentLight: "#2D2050",
  accentText: "#FFFFFF",
  placeholder: "#5A5870",
  shadow: "#000000",
  // dark card palette .. muted but colorful
  cards: ["#3D2B5A", "#4D2B3D", "#1E3D35", "#3D3520", "#1E2D4D"],
  cardText: "#F0EEF8",
};

export type Theme = typeof light;

// card base .. compose adds tablet padding

const cardBase = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    padding: 16,
    borderRadius: 24,
  },
});

const cardTablet = StyleSheet.create({
  card: {
    padding: 20,
    margin: 8,
  },
});

export const composedCardPhone = cardBase.card;
export const composedCardTablet = StyleSheet.compose(cardBase.card, cardTablet.card);

// list screen

export const listStyles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 6,
  },
  headerLeft: { flex: 1 },
  greeting: {
    fontSize: 13,
    fontWeight: "500",
    marginBottom: 2,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  noteCount: {
    fontSize: 13,
    marginTop: 2,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingBottom: 4,
  },
  themeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  themeLabel: { fontSize: 11 },
  toggle: {
    width: 38,
    height: 22,
    borderRadius: 11,
    justifyContent: "center",
  },
  toggleThumb: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },

  // search bar .. full width pill below header
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 6,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
  },

  // masonry grid
  grid: {
    paddingHorizontal: 10,
    paddingTop: 6,
  },
  column: {
    flex: 1,
  },

  // card internals
  cardTag: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 8,
    opacity: 0.6,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 6,
    lineHeight: 20,
  },
  cardPreview: {
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 10,
    opacity: 0.75,
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardDate: {
    fontSize: 10,
    opacity: 0.55,
  },
  cardMenu: {
    padding: 4,
    marginRight: -4,
  },

  // empty state
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 60,
    gap: 10,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: 40,
    lineHeight: 20,
  },

  noResultsContainer: { paddingTop: 60, alignItems: "center" },
  noResultsText: { fontSize: 14 },

  // FAB
  fab: {
    position: "absolute",
    alignSelf: "center",
    left: 100,
    right: 100,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingVertical: 14,
    borderRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },
});

// modal

export const modalStyles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(26,26,46,0.45)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 48,
  },
  popup: {
    width: "100%",
    borderRadius: 24,
    overflow: "hidden",
  },
  divider: { height: StyleSheet.hairlineWidth },
  button: { paddingVertical: 16, alignItems: "center" },
  editText: { fontSize: 16 },
  deleteText: { fontSize: 16, color: "#E05A7A" },
  cancelText: { fontSize: 16, fontWeight: "700" },
});

// editor

export const editorStyles = StyleSheet.create({
  container: { flex: 1 },

  // tall colorful header with image
  headerImage: { height: 140 },
  headerOverlay: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 0,
    paddingTop: 12,
    justifyContent: "space-between",
  },
  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backButton: { padding: 8 },
  backLabel: { fontSize: 24, color: "#fff", fontWeight: "300" },
  headerDate: {
    fontSize: 12,
    color: "rgba(255,255,255,0.75)",
    fontStyle: "italic",
    paddingBottom: 20,
  },

  // floating paper card that overlaps the header
  paperCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 24,
    padding: 22,
    paddingBottom: 16,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },

  titleInput: {
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -0.3,
    marginBottom: 14,
    padding: 0,
  },
  divider: {
    height: 1,
    borderRadius: 1,
    marginBottom: 16,
    opacity: 0.2,
  },
  bodyInput: {
    fontSize: 15,
    lineHeight: 26,
    padding: 0,
    textAlignVertical: "top",
  },

  // save bar
  saveBar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  saveButton: {
    borderRadius: 28,
    paddingVertical: 15,
    alignItems: "center",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  saveButtonDisabled: { opacity: 0.4, shadowOpacity: 0, elevation: 0 },
  saveLabel: { fontSize: 16, fontWeight: "700", letterSpacing: 0.3 },
});
