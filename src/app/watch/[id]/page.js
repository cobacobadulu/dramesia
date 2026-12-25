return (
  <div className="max-w-md mx-auto h-[calc(100dvh-56px)] overflow-hidden">
    <div className="relative h-full">
      <button
        onClick={() => router.back()}
        className="absolute top-3 left-3 z-30 w-9 h-9 rounded-full glass flex items-center justify-center"
      >
        <ChevronLeft size={18} />
      </button>

      <VideoPlayer
        src={currentEpisode?.videoUrl || ""}
        title={drama.title}
        provider={drama.provider}
        description={drama.description}
        episodeLabel={`Ep ${currentEpisode?.number || 1} / ${episodes.length}`}
        onOpenEpisodes={() => setShowEpisodes(true)}
        onLike={() => {}}
        onComment={() => setShowComments(true)}
        onShare={() => {}}
      />
    </div>

    {message && (
      <p className="px-4 py-2 text-xs text-red-400">{message}</p>
    )}

    <EpisodeModal
      isOpen={showEpisodes}
      onClose={() => setShowEpisodes(false)}
      episodes={episodes.map((ep) => ({
        ...ep,
        locked: !isUnlocked(ep),
      }))}
      currentEpisode={currentEpisode?.number || 1}
      onSelect={handleSelectEpisode}
      loading={loadingUnlock}
      freeLimit={FREE_LIMIT}
    />

    <CommentModal
      isOpen={showComments}
      onClose={() => setShowComments(false)}
      dramaId={drama.id}
    />

    <UnlockModal
      isOpen={!!pendingLockedEpisode}
      episodeNumber={pendingLockedEpisode?.number}
      totalEpisodes={episodes.length}
      freeLimit={FREE_LIMIT}
      onClose={() => setPendingLockedEpisode(null)}
      onUpgradeVip={() => {
        setPendingLockedEpisode(null)
        router.push("/profil")
      }}
      onBuyCoin={handleUnlockWithCoin}
      onPlayLast={handlePlayLastUnlocked}
      loading={loadingUnlock}
    />
  </div>
)
